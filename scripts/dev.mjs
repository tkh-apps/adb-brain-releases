import { spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const buildScript = path.join(root, "scripts", "build.mjs");
const port = Number(process.env.PORT || 8080);
const clients = new Set();

const mimeTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".ico", "image/x-icon"],
  [".txt", "text/plain; charset=utf-8"],
]);

const reloadScript =
  "<script>(()=>{try{const e=new EventSource('/__reload');e.onmessage=()=>location.reload();}catch{}})();</script>";

function rebuild() {
  const result = spawnSync(process.execPath, [buildScript], {
    cwd: root,
    stdio: "inherit",
  });
  if (result.status !== 0) {
    console.error("[dev] build failed; serving the last successful output");
  }
}

function notifyReload() {
  for (const client of clients) {
    client.write("data: reload\n\n");
  }
}

let timer;
function scheduleRebuild() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    rebuild();
    notifyReload();
  }, 200);
}

function resolvePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  let target = path.resolve(root, `.${decoded}`);

  if (target !== root && !target.startsWith(`${root}${path.sep}`)) {
    return null;
  }

  if (decoded.endsWith("/")) {
    target = path.join(target, "index.html");
  } else if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    target = path.join(target, "index.html");
  } else if (!fs.existsSync(target) && !path.extname(target)) {
    if (fs.existsSync(`${target}.html`)) {
      target = `${target}.html`;
    } else if (fs.existsSync(path.join(target, "index.html"))) {
      target = path.join(target, "index.html");
    }
  }

  return target;
}

rebuild();

const server = http.createServer((request, response) => {
  if (request.url === "/__reload") {
    response.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });
    response.write("retry: 1000\n\n");
    clients.add(response);
    request.on("close", () => clients.delete(response));
    return;
  }

  const target = resolvePath(request.url || "/");
  if (!target || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const ext = path.extname(target).toLowerCase();
  const headers = {
    "Content-Type": mimeTypes.get(ext) || "application/octet-stream",
    "Cache-Control": "no-store",
  };

  if (ext === ".html") {
    let html = fs.readFileSync(target, "utf8");
    html = html.replace("</body>", `${reloadScript}</body>`);
    response.writeHead(200, headers);
    response.end(html);
    return;
  }

  response.writeHead(200, headers);
  response.end(fs.readFileSync(target));
});

server.listen(port, "127.0.0.1", () => {
  console.log(`[dev] ADB Brain release + trust site: http://127.0.0.1:${port}/`);
  console.log("[dev] edit content/ or scripts/build.mjs; the site rebuilds automatically");
});

const contentDir = path.join(root, "content");
if (fs.existsSync(contentDir)) {
  fs.watch(contentDir, { recursive: true }, scheduleRebuild);
}
fs.watch(buildScript, scheduleRebuild);

function shutdown() {
  server.close(() => process.exit(0));
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
