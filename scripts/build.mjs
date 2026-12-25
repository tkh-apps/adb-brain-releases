import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

const contact = "tkhadb@gmail.com";
const publisher = "Autonomous Development Brain";
// Effective date for the 2026-12-24 batch go-live (human decision).
const effDate = "2026-12-24";

const sourcePath = path.join(root, "content", "privacy.md");
let policyMarkdown = fs.readFileSync(sourcePath, "utf8");
// Tolerate both LF and CRLF line endings from the editor/checkout.
policyMarkdown = policyMarkdown.replace(
  /^> \*\*Published URL[\s\S]*?\r?\n\r?\n/m,
  "",
);
policyMarkdown = policyMarkdown.replace(
  /^> \*\*Publishing note[\s\S]*?\r?\n\r?\n/m,
  "",
);
policyMarkdown = policyMarkdown.replace(
  /^# ADB Brain Privacy Policy\r?\n\r?\n/,
  "",
);
policyMarkdown = policyMarkdown.replace(
  /^\*\*Effective date:\*\*.*\r?\n\*\*Version:\*\*.*\r?\n\r?\n/,
  "",
);

const policyHtml = marked.parse(policyMarkdown);

// Archived policy versions (kept for legal traceability; plan §5 versioning).
// The archived header (effective date/version/app/publisher) is intentionally kept in
// the body — an archived policy should show its own metadata. Only the H1 is dropped,
// because page() already renders the title. Relative links are rewritten from the
// live page's location (privacy/) to the archive page's location, so archived copies
// keep pointing at the same live documents.
function renderArchivedPolicy(file, outputDir) {
  let html = marked.parse(
    fs
      .readFileSync(path.join(root, "content", "privacy-archive", file), "utf8")
      .replace(/^# ADB Brain Privacy Policy\r?\n\r?\n/, ""),
  );
  html = html.replace(/href="([^"]+)"/g, (match, href) => {
    if (/^(https?:|mailto:|#|\/\/)/.test(href)) return match;
    const target = path.posix.normalize(path.posix.join("privacy", href));
    let rel = path.posix.relative(outputDir, target);
    if (href.endsWith("/") && !rel.endsWith("/")) rel += "/";
    if (rel === "") rel = "./";
    return `href="${rel}"`;
  });
  return html;
}
const archiveHtml202609 = renderArchivedPolicy(
  "2026-12-09.md",
  "privacy/archive/2026-12-09",
);
const archiveHtml202616 = renderArchivedPolicy(
  "2026-12-16.md",
  "privacy/archive/2026-12-16",
);
const archiveHtml202622 = renderArchivedPolicy(
  "2026-12-22.md",
  "privacy/archive/2026-12-22",
);

const styles = `:root { color-scheme: light dark; --ink:#1f2937; --muted:#64748b; --line:#e2e8f0; --bg:#f8fafc; --panel:#ffffff; --brand:#0f172a; --accent:#047857; --accent-soft:#f0fdf4; }
* { box-sizing: border-box; }
body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; line-height:1.65; color:var(--ink); background:var(--bg); }
a { color:var(--accent); }
header { background:var(--brand); color:#f8fafc; padding:1.5rem 1.25rem 2.25rem; }
header .wrap, main, footer { max-width: 900px; margin:0 auto; }
header .badge { display:inline-block; font-size:.72rem; letter-spacing:.08em; text-transform:uppercase; background:#1e293b; padding:.22rem .6rem; border-radius:999px; margin-bottom:.9rem; }
header h1 { margin:.2rem 0 0; font-size:1.75rem; line-height:1.25; }
header p { margin:.55rem 0 0; opacity:.82; max-width: 65ch; }
nav { display:flex; flex-wrap:wrap; gap:.35rem .9rem; align-items:center; margin-top:1.25rem; font-size:.92rem; }
nav .home { font-weight:700; color:#f8fafc; margin-right:.5rem; }
nav a { color:#d1fae5; text-decoration:none; }
nav a:hover { text-decoration:underline; }
main { background:var(--panel); padding:2rem 1.5rem; margin:1.5rem auto; width:calc(100% - 2rem); max-width:900px; border:1px solid var(--line); border-radius:14px; }
h2 { margin-top:2rem; font-size:1.3rem; }
h3 { margin-top:1.5rem; }
code { background:#f1f5f9; padding:.1rem .3rem; border-radius:4px; }
blockquote { border-left:4px solid #10b981; margin:1rem 0; padding:.5rem 1rem; background:var(--accent-soft); }
ul, ol { padding-left:1.35rem; }
table { border-collapse:collapse; width:100%; margin:1rem 0; font-size:.93rem; }
th, td { border:1px solid var(--line); padding:.5rem .65rem; text-align:left; vertical-align:top; }
th { background:#f1f5f9; }
code { word-break:break-word; }
.cards { display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:1rem; margin:1.25rem 0; }
.card { display:block; padding:1rem 1.1rem; border:1px solid var(--line); border-radius:12px; text-decoration:none; color:inherit; background:var(--panel); }
.card strong { display:block; margin-bottom:.25rem; }
.card span { color:var(--muted); font-size:.92rem; }
.card:hover { border-color:var(--accent); }
.note { padding:1rem 1.1rem; border:1px solid var(--line); border-radius:12px; background:var(--accent-soft); }
.draft { padding: .9rem 1.1rem; border:1px solid #f59e0b; border-radius:12px; background:#fffbeb; color:#78350f; margin-bottom:1.25rem; }
.status-line { font-size:.9rem; color:var(--muted); border-bottom:1px solid var(--line); padding-bottom:.8rem; margin:0 0 .5rem; }
.status { display:inline-block; font-size:.72rem; letter-spacing:.04em; text-transform:uppercase; padding:.12rem .45rem; border-radius:999px; background:#e2e8f0; color:#475569; margin-left:.35rem; }
.status.live { background:#d1fae5; color:#065f46; }
.status.draft { background:#fef3c7; color:#92400e; }
footer { padding:1.5rem; color:var(--muted); font-size:.9rem; text-align:center; }
footer a { color:inherit; }
@media (prefers-color-scheme: dark) {
  body { background:#020617; color:#e2e8f0; }
  main { background:#0f172a; border-color:#1e293b; }
  code { background:#1e293b; }
  th { background:#1e293b; }
  blockquote, .note { background:#052e16; border-color:#14532d; }
  .card { background:#0f172a; border-color:#1e293b; }
  .card span, footer { color:#94a3b8; }
  .draft { background:#451a03; border-color:#b45309; color:#fde68a; }
  .status { background:#1e293b; color:#cbd5e1; }
  .status.live { background:#064e3b; color:#a7f3d0; }
  .status.draft { background:#78350f; color:#fde68a; }
  a { color:#34d399; }
}
`;

function page({ title, subtitle, body, base = "", draft = false, version, effective }) {
  const home = base || "./";
  const draftBanner = draft
    ? `<div class="draft"><strong>Draft — pending legal review.</strong> This page is not yet a binding policy or agreement. Contact <a href="mailto:${contact}">${contact}</a> for the current version.</div>`
    : "";
  const statusLine =
    version && effective
      ? `<p class="status-line"><strong>Version ${version}</strong> · Effective ${effective}</p>`
      : "";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${subtitle}">
  <title>${title}</title>
  <link rel="stylesheet" href="${base}styles.css">
</head>
<body>
  <header>
    <div class="wrap">
      <div class="badge">ADB Brain</div>
      <h1>${title}</h1>
      <p>${subtitle}</p>
      <nav>
        <a class="home" href="${home}">ADB Brain</a>
        <a href="${base}privacy/">Privacy</a>
        <a href="${base}releases/">Releases</a>
        <a href="${base}press/">Press</a>
        <a href="${base}legal/">Legal</a>
        <a href="https://github.com/tkh-apps/adb-brain-releases/releases">GitHub Releases</a>
      </nav>
    </div>
  </header>
  <main>
${draftBanner}
${statusLine}
${body}
  </main>
  <footer>
    ADB Brain · ${publisher} · <a href="mailto:${contact}">${contact}</a>
  </footer>
</body>
</html>
`;
}

function write(relativePath, html) {
  const target = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}

fs.writeFileSync(path.join(root, "styles.css"), styles);

write(
  "index.html",
  page({
    title: "ADB Brain — Trust & Releases",
    subtitle:
      "Public trust, release, and legal information for the ADB Brain desktop application.",
    body: `<h2>Trust & releases</h2>
<p>ADB Brain is a desktop client published by <strong>${publisher}</strong>. It connects to a backend that you or your organization operate. The built-in <strong>Try demo</strong> uses bundled sample data and no backend.</p>
<div class="cards">
  <a class="card" href="privacy/"><strong>Privacy Policy</strong><span>What the app processes, where data goes, local storage, retention, and choices. <span class="status live">Live</span></span></a>
  <a class="card" href="releases/"><strong>Releases</strong><span>Published packages, release assets, checksums, and signing notes.</span></a>
  <a class="card" href="press/"><strong>Press & PR</strong><span>Press contact, announcements, and public-relations material.</span></a>
  <a class="card" href="legal/"><strong>Legal & trust</strong><span>Terms/EULA, security, AI, subprocessors, cookies, licensing, accessibility. <span class="status draft">Drafts</span></span></a>
</div>
<div class="note">
  <strong>All trust &amp; legal documents are live.</strong> The <a href="privacy/">Privacy Policy</a> is version 1.3 (effective 2026-12-24); every other document — terms, security, vulnerability disclosure, AI, subprocessors, cookies, licensing, platform supplements, release &amp; support policy, accessibility, legal imprint, copyright, export, DPA, and enterprise — is version 1.0, effective 2026-12-24. See the <a href="legal/">legal index</a> for the full list. Contact <a href="mailto:${contact}">${contact}</a> with questions.
</div>`,
  }),
);

write(
  "privacy/index.html",
  page({
    title: "ADB Brain Privacy Policy",
    subtitle: "Effective date: 2026-12-24 · Version 1.3",
    base: "../",
    body: policyHtml,
  }),
);

write(
  "privacy/archive/index.html",
  page({
    title: "ADB Brain Privacy Policy Archive",
    subtitle: "Previous versions of the privacy policy.",
    base: "../../",
    body: `<h2>Policy archive</h2>
<p>Versions are retained here for traceability. The
<a href="../">current policy</a> is the one that applies.</p>
<ul>
  <li><strong>Version 1.3</strong> — effective 2026-12-24 —
  <a href="../">current policy</a></li>
  <li><strong>Version 1.2</strong> — effective 2026-12-22, superseded 2026-12-24 —
  <a href="2026-12-22/">archived copy</a></li>
  <li><strong>Version 1.1</strong> — effective 2026-12-16, superseded 2026-12-22 —
  <a href="2026-12-16/">archived copy</a></li>
  <li><strong>Version 1.0</strong> — effective 2026-12-09, superseded 2026-12-16 —
  <a href="2026-12-09/">archived copy</a></li>
</ul>
<p>Later versions will be added here when the policy changes. Draft documents have no
effective date and do not appear in this archive.</p>`,
  }),
);

write(
  "privacy/archive/2026-12-09/index.html",
  page({
    title: "ADB Brain Privacy Policy — version 1.0",
    subtitle: "Archived: effective 2026-12-09, superseded 2026-12-16.",
    base: "../../../",
    body: `<div class="note"><strong>Archived version.</strong> This is the privacy
policy as effective 2026-12-09, superseded by
<a href="../../">version 1.1 on 2026-12-16</a>. It is retained for reference and is not
the current policy.</div>
${archiveHtml202609}`,
  }),
);

write(
  "privacy/archive/2026-12-16/index.html",
  page({
    title: "ADB Brain Privacy Policy — version 1.1",
    subtitle: "Archived: effective 2026-12-16, superseded 2026-12-22.",
    base: "../../../",
    body: `<div class="note"><strong>Archived version.</strong> This is the privacy
policy as effective 2026-12-16 (version 1.1), superseded by
<a href="../../">version 1.2 on 2026-12-22</a>. It is retained for reference and is not
the current policy.</div>
${archiveHtml202616}`,
  }),
);

write(
  "privacy/archive/2026-12-22/index.html",
  page({
    title: "ADB Brain Privacy Policy — version 1.2",
    subtitle: "Archived: effective 2026-12-22, superseded 2026-12-24.",
    base: "../../../",
    body: `<div class="note"><strong>Archived version.</strong> This is the privacy
policy as effective 2026-12-22 (version 1.2), superseded by
<a href="../../">version 1.3 on 2026-12-24</a>. It is retained for reference and is not
the current policy.</div>
${archiveHtml202622}`,
  }),
);

const supplementIntro = (platform) =>
  `<p>This is a platform supplement to the <a href="../">ADB Brain Privacy Policy</a>,
which governs overall. It covers only ${platform}-specific details and does not change
what the canonical policy says.</p>`;

write(
  "privacy/windows/index.html",
  page({
    title: "ADB Brain Privacy — Windows (Microsoft Store)",
    subtitle: "Platform supplement for the Microsoft Store channel.",
    base: "../../",
    version: "1.0", effective: effDate,
    body: `<h2>Channel status</h2>
<p>Windows via the Microsoft Store is the live distribution channel for ADB Brain.</p>
${supplementIntro("Windows")}
<h2>What is specific to Windows</h2>
<ul>
  <li><strong>Delivery and signing:</strong> the Store delivers the package and re-signs
  it after certification. Updates arrive through the Store.</li>
  <li><strong>WebView2 runtime:</strong> the app runs inside Microsoft's WebView2
  runtime, which Microsoft distributes and updates with Windows. Any diagnostic or
  telemetry data from the runtime is handled under
  <a href="https://privacy.microsoft.com/privacystatement">Microsoft's privacy
  statement</a>, not this policy.</li>
  <li><strong>Store account data:</strong> Microsoft Store account, install, and update
  records are governed by Microsoft's policies.</li>
  <li><strong>Permissions:</strong> the app requests no special Windows permissions
  beyond normal app operation. Optional LAN discovery operates on your local network only
  and does not use location services.</li>
  <li><strong>Local data:</strong> identical to the canonical policy — see the
  <a href="../../cookies/">cookies and local storage notice</a> for the exact keys.</li>
  <li><strong>Reviewers:</strong> the built-in <strong>Try demo</strong> entry runs the
  app entirely on-device with bundled sample data and no backend, so the core flows can
  be exercised without any account or server.</li>
</ul>
<p>Questions: <a href="mailto:${contact}">${contact}</a>.</p>`,
  }),
);

write(
  "privacy/apple/index.html",
  page({
    title: "ADB Brain Privacy — Apple (iOS/iPadOS)",
    subtitle: "Platform supplement for the Apple App Store channel.",
    base: "../../",
    version: "1.0", effective: effDate,
    body: `<h2>Channel status</h2>
<p><strong>Not launched yet.</strong> This supplement is prepared in advance; no Apple
Store submission has been made. It will be reviewed against the actual submission before
use.</p>
${supplementIntro("iOS/iPadOS")}
<h2>What will be specific to Apple platforms</h2>
<ul>
  <li><strong>App Privacy label:</strong> the Publisher collects no data directly through
  the app — the client sends account, conversation, and prompt data only to the backend
  <em>you</em> configure. Data handling by Apple (Store) and by the font CDN is described
  in the canonical policy's third-party section.</li>
  <li><strong>Minimum version:</strong> the iOS/iPadOS build targets iOS/iPadOS 16.0 or
  newer.</li>
  <li><strong>Connections:</strong> the app requests no App Transport Security
  exceptions, so backend connections on iOS must be encrypted (HTTPS/WSS).</li>
  <li><strong>Local network:</strong> the optional LAN discovery feature may trigger the
  platform's local-network permission prompt when used; it finds backends on your own
  network and does not use location services.</li>
  <li><strong>Reviewers:</strong> the built-in <strong>Try demo</strong> entry runs
  entirely on-device with bundled sample data and no backend.</li>
  <li><strong>Apple's own handling:</strong> Store and platform data are governed by
  Apple's privacy policy.</li>
</ul>
<p>Questions: <a href="mailto:${contact}">${contact}</a>.</p>`,
  }),
);

write(
  "privacy/android/index.html",
  page({
    title: "ADB Brain Privacy — Android (Google Play)",
    subtitle: "Platform supplement for the Google Play channel.",
    base: "../../",
    version: "1.0", effective: effDate,
    body: `<h2>Channel status</h2>
<p><strong>Not launched yet.</strong> This supplement is prepared in advance; no Google
Play submission has been made. It will be reviewed against the actual submission before
use.</p>
${supplementIntro("Android")}
<h2>What will be specific to Android</h2>
<ul>
  <li><strong>Declared permissions:</strong> the app declares only the
  <code>android.permission.INTERNET</code> permission. It does not request location,
  contacts, camera, microphone, or storage permissions.</li>
  <li><strong>Data safety form:</strong> the Publisher collects no data through the app —
  the client sends data only to the backend you configure, which is not operated by the
  Publisher. Local data (preferences, drafts, connection records) stays on the device as
  described in the canonical policy.</li>
  <li><strong>Local network:</strong> optional LAN discovery operates within your own
  network to find backends; no location permission is used for it.</li>
  <li><strong>Reviewers:</strong> the built-in <strong>Try demo</strong> entry runs
  entirely on-device with bundled sample data and no backend.</li>
  <li><strong>Google's own handling:</strong> Play Store and platform data are governed by
  Google's privacy policy.</li>
</ul>
<p>Questions: <a href="mailto:${contact}">${contact}</a>.</p>`,
  }),
);

write(
  "privacy/huawei/index.html",
  page({
    title: "ADB Brain Privacy — Huawei (AppGallery)",
    subtitle: "Platform supplement for the Huawei AppGallery channel.",
    base: "../../",
    version: "1.0", effective: effDate,
    body: `<h2>Channel status</h2>
<p><strong>Not launched yet.</strong> This supplement is prepared in advance; no
AppGallery submission has been made. Platform specifics for EMUI/HarmonyOS builds will be
confirmed against the actual build and submission before use.</p>
${supplementIntro("Huawei/AppGallery")}
<h2>What will be specific to Huawei channels</h2>
<ul>
  <li><strong>AppGallery privacy form:</strong> the same client-only posture applies — the
  Publisher collects no data through the app; the client sends data only to the backend
  you configure.</li>
  <li><strong>Platform runtime:</strong> the app runs in the platform's system web view
  under Huawei's platform terms; any platform-level data handling is governed by Huawei's
  privacy policy.</li>
  <li><strong>Permissions:</strong> the Android-based build declares only the Internet
  permission (see the <a href="../android/">Android supplement</a>); HarmonyOS-specific
  declarations will be recorded here when that build exists.</li>
  <li><strong>Reviewers:</strong> the built-in <strong>Try demo</strong> entry runs
  entirely on-device with bundled sample data and no backend.</li>
</ul>
<p>Questions: <a href="mailto:${contact}">${contact}</a>.</p>`,
  }),
);

write(
  "privacy/web/index.html",
  page({
    title: "ADB Brain Privacy — Web / PWA",
    subtitle: "Platform supplement for the web build and this trust website.",
    base: "../../",
    version: "1.0", effective: effDate,
    body: `<h2>Channel status</h2>
<p>The web/PWA build of the app is a planned channel. This supplement also covers how the
public trust website itself handles data.</p>
${supplementIntro("web/PWA")}
<h2>The app's web build</h2>
<ul>
  <li><strong>Who hosts it:</strong> the web build must be hosted by you or your backend
  operator. The hosting provider and domain are the operator's subprocessors, not the
  Publisher's.</li>
  <li><strong>Browser storage:</strong> the same local/session storage keys apply — see
  the <a href="../../cookies/">cookies and local storage notice</a>. A backend you
  configure may set cookies or tokens under that operator's policy.</li>
  <li><strong>Service worker:</strong> the web build may register a service worker that
  caches application files for offline use. It does not cache your conversations.</li>
  <li><strong>Transport:</strong> serve the app and backend over HTTPS.</li>
</ul>
<h2>This trust website</h2>
<p>The public trust pages are a static site hosted on GitHub Pages with no trackers,
analytics, or forms — see the canonical policy's "This trust website" section and the
<a href="../../subprocessors/">subprocessor list</a>.</p>
<p>Questions: <a href="mailto:${contact}">${contact}</a>.</p>`,
  }),
);

write(
  "release-policy/index.html",
  page({
    title: "ADB Brain Release & Support Policy",
    subtitle: "Supported versions, updates, and deprecation.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>Channels and supported versions</h2>
<p>The Microsoft Store is the primary distribution channel. The supported version is the
latest version published on the channel you installed from. Older versions receive no
guaranteed fixes; updating is the way to stay supported.</p>
<h2>Updates</h2>
<p>Updates, including security fixes, are delivered through the Store after
certification. There is no guaranteed update cadence; releases happen as changes are
ready. Any direct-download channel, if ever introduced, will publish its update, signing,
and checksum policy on the <a href="../releases/">releases page</a> at that time.</p>
<h2>Deprecation and withdrawal</h2>
<p>If a version or channel is deprecated or the app is withdrawn from distribution, the
change will be recorded in the <a href="../changelog/">policy changelog</a> and reflected
in the store listing where possible. Existing installs may continue to run but will
receive no further updates.</p>
<h2>Support</h2>
<p>Support is best-effort — see <a href="../support/">support &amp; contact</a>. Release
checksums and licence notices for a specific version are available on request via
<a href="mailto:${contact}">${contact}</a> and are published with release assets when
releases exist (<a href="../licenses/">licenses</a>).</p>
<p>This page does not create a service-level agreement.</p>`,
  }),
);

write(
  "releases/index.html",
  page({
    title: "ADB Brain Releases",
    subtitle: "Published packages, release assets, and signing notes.",
    base: "../",
    body: `<h2>Where to get ADB Brain</h2>
<p><strong>Windows:</strong> the app is distributed through the Microsoft Store; the Store
delivers and re-signs the package after certification. <strong>Other platforms:</strong> versions
for macOS, iOS/iPadOS, Android, HarmonyOS, and web/PWA may be offered later through their
respective stores or channels; each channel's listing will link back to this trust center.</p>
<p>Packages we publish ourselves appear as
<a href="https://github.com/tkh-apps/adb-brain-releases/releases">GitHub Release assets</a>.
Direct-download installers are not currently offered as trusted downloads. If direct
distribution is added, artifacts, checksums, SBOM/license notices, update manifests, and
signing details will be published here.</p>
<h2>Release integrity</h2>
<p>Where a release is published, its release notes and checksums accompany it. Do not
install an artifact from an untrusted mirror. For any specific version, checksums and
licence notices are available on request via <a href="mailto:${contact}">${contact}</a>.</p>
<h2>Supported channels</h2>
<p>The Microsoft Store is the primary channel today. Store packages are updated when a new
version passes Store certification; any direct-download channel, if introduced, will state
its update and signing policy on this page at that time.</p>`,
  }),
);

write(
  "press/index.html",
  page({
    title: "ADB Brain Press & Public Relations",
    subtitle: "Press contact, announcements, and public-relations material.",
    base: "../",
    body: `<h2>Press & public relations</h2>
<p>For press and public-relations inquiries, contact <a href="mailto:${contact}">${contact}</a>.</p>
<p>Release notes and announcements will be published here. Documentation and legal corrections may be submitted as pull requests to the public release repository.</p>`,
  }),
);

write(
  "legal/index.html",
  page({
    title: "ADB Brain Legal & Trust",
    subtitle: "Legal and trust documents for ADB Brain.",
    base: "../",
    body: `<h2>Legal & trust</h2>
<p>Every document on this site is live and carries a version number and effective date.
The Privacy Policy (v1.2) is the canonical data document; the Terms are informational —
for Microsoft Store installs, Microsoft's Standard Application License Terms are the
licence terms. Contact <a href="mailto:${contact}">${contact}</a> with questions.</p>
<ul>
  <li><a href="../privacy/">Privacy Policy</a> <span class="status live">Live</span></li>
  <li><a href="../privacy/archive/">Privacy policy archive</a> <span class="status live">Live</span></li>
  <li><a href="../privacy/windows/">Privacy — Windows (Microsoft Store) supplement</a> <span class="status live">Live</span></li>
  <li><a href="../privacy/apple/">Privacy — Apple (iOS/iPadOS) supplement</a> <span class="status live">Live</span></li>
  <li><a href="../privacy/android/">Privacy — Android (Google Play) supplement</a> <span class="status live">Live</span></li>
  <li><a href="../privacy/huawei/">Privacy — Huawei (AppGallery) supplement</a> <span class="status live">Live</span></li>
  <li><a href="../privacy/web/">Privacy — Web/PWA supplement</a> <span class="status live">Live</span></li>
  <li><a href="../terms/">Terms of Service / EULA</a> <span class="status live">Live</span></li>
  <li><a href="../security/">Security overview</a> <span class="status live">Live</span></li>
  <li><a href="../security/disclosure/">Vulnerability disclosure</a> <span class="status live">Live</span></li>
  <li><a href="../ai/">AI and model-use disclosure</a> <span class="status live">Live</span></li>
  <li><a href="../subprocessors/">Subprocessors and third parties</a> <span class="status live">Live</span></li>
  <li><a href="../cookies/">Cookies and local storage</a> <span class="status live">Live</span></li>
  <li><a href="../licenses/">Open-source licenses and notices</a> <span class="status live">Live</span></li>
  <li><a href="../release-policy/">Release &amp; support policy</a> <span class="status live">Live</span></li>
  <li><a href="../accessibility/">Accessibility statement</a> <span class="status live">Live</span></li>
  <li><a href="../legal/imprint/">Legal imprint / publisher identity</a> <span class="status live">Live</span></li>
  <li><a href="../legal/copyright/">Copyright &amp; IP notice</a> <span class="status live">Live</span></li>
  <li><a href="../legal/export/">Export &amp; sanctions notice</a> <span class="status live">Live</span></li>
  <li><a href="../dpa/">Data Processing Addendum</a> <span class="status live">Live</span></li>
  <li><a href="../enterprise/">Enterprise/security pack</a> <span class="status live">Live</span></li>
  <li><a href="../support/">Support and contact</a> <span class="status live">Live</span></li>
  <li><a href="../changelog/">Policy changelog</a> <span class="status live">Live</span></li>
</ul>`,
  }),
);

write(
  "legal/imprint/index.html",
  page({
    title: "ADB Brain Legal Imprint",
    subtitle: "Publisher identity and contact details.",
    base: "../../",
    version: "1.0", effective: effDate,
    body: `<h2>Publisher</h2>
<p><strong>${publisher}</strong> ("the Publisher") publishes the ADB Brain application and
this trust center. The Publisher is an individual publishing publicly under this trade
name.</p>
<h2>Contact</h2>
<p>Email: <a href="mailto:${contact}">${contact}</a> — for support, privacy, legal, and
security enquiries. See also <a href="../../support/">support &amp; contact</a>.</p>
<h2>Legal identity details</h2>
<p>The Publisher's legal name, postal/registered address, and any registration or tax
details are provided where required by law — for example, in response to a lawful request
or where a distribution channel requires them. They are not published on this page by
choice; email <a href="mailto:${contact}">${contact}</a> to request identifying details
where you have a legal basis to ask.</p>
<h2>Scope of this page</h2>
<p>This imprint applies to the app and the documents on this site on every platform where
the app is distributed. Platform stores (Microsoft, Apple, Google, Huawei) are separate
entities with their own legal notices.</p>`,
  }),
);

write(
  "terms/index.html",
  page({
    title: "ADB Brain Terms of Service / EULA",
    subtitle: "Terms of Service / EULA for the ADB Brain application.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>1. Status and how acceptance works</h2>
<p>These terms are informational and effective from the date shown above. They describe
how the app is intended to be used; they are not a click-through contract you have to
accept.</p>
<p><strong>Store installs:</strong> copies obtained from the Microsoft Store are licensed
under Microsoft's Standard Application License Terms, which apply to that install. These
terms supplement — but do not replace — the licence terms that apply to your install. If
the app is later distributed through other stores, that store's licence terms apply to
its installs in the same way. If a direct-download channel is ever offered, the acceptance
method for it will be stated here at that time.</p>
<h2>2. Who these terms are between</h2>
<p>These terms are between you and <strong>${publisher}</strong> ("we", "us"), the publisher of
the ADB Brain client app. ADB Brain is a client for a backend that you or your
organization operate. We do not operate a central ADB Brain backend and we do not control
the backend you choose; the backend operator's own terms and privacy policy govern that
service. "You" means the individual or organization using the app.</p>
<h2>3. The app and the platforms it runs on</h2>
<p>ADB Brain is distributed for Windows through the Microsoft Store, and may in future be
made available for macOS, iOS/iPadOS, Android, HarmonyOS, and the web/PWA. These terms
apply to the app on every platform where it is available. Platform vendors (Microsoft,
Apple, Google, Huawei, and others) are not parties to these terms, but their store terms
and policies apply to distribution through their channels.</p>
<h2>4. Licence grant</h2>
<p>Subject to these terms, we grant you a personal, worldwide, non-exclusive,
non-transferable licence to install and use the app for its intended purpose — as a
client for a backend you or your organization are authorised to use. The app is licensed,
not sold. No ownership of the app, its design, its name, or its branding is transferred
to you.</p>
<h2>5. Restrictions</h2>
<p>You may not copy, modify, distribute, sell, or sublicense the app; remove or alter
proprietary notices; or use the app to circumvent licence or access controls. You may not
reverse-engineer, decompile, or disassemble the app except to the extent such a
restriction is not permitted by the law that applies to you (for example, mandatory
interoperability exceptions).</p>
<h2>6. Acceptable use</h2>
<p>Do not use the app to break the law, infringe the rights of others, distribute malware,
attack or probe systems, access data without authorization, or send content you have no
right to send. You are responsible for the backend you connect to, for having the right
to use it, and for the content you process through it.</p>
<h2>7. Your content and your backend</h2>
<p>Your conversations, prompts, drafts, and any content you process remain yours (or your
organization's). We do not receive them unless you connect to a backend we operate or
contact us directly. You are responsible for backing up data stored on your backend; the
backend operator controls retention, export, and deletion of that data.</p>
<h2>8. Third-party and open-source components</h2>
<p>The app includes third-party and open-source components, each under its own licence.
See the <a href="../licenses/">open-source notices</a>. Those component licences govern
those components; these terms govern the app as a whole.</p>
<h2>9. AI features and outputs</h2>
<p>The app can display AI-generated responses produced by the backend you connect to. AI
output may be inaccurate, incomplete, biased, or unsuitable; you must review it before
relying on it. The app does not provide legal, medical, financial, or other professional
advice. See the <a href="../ai/">AI and model-use disclosure</a> for how roles and data
flow between you, the backend operator, and AI providers.</p>
<h2>10. Updates and distribution channels</h2>
<p>The app receives updates, including security fixes. Updates for Store-distributed
copies are delivered through the Store; any direct-download channel, if introduced, will
describe its update and signing policy on the <a href="../releases/">releases page</a>.
Using the app means you accept the version you are running; an updated version may
replace the one you installed.</p>
<h2>11. No warranty</h2>
<p>The app is provided "as is" and "as available", without warranties of any kind, to the
extent permitted by law — including any implied warranties of merchantability, fitness for
a particular purpose, and non-infringement. We do not warrant that the app will be
uninterrupted, error-free, or secure, or that it will meet your requirements. Nothing in
these terms excludes warranties that cannot be excluded by law.</p>
<h2>12. Limitation of liability</h2>
<p>To the extent permitted by law, ${publisher} is not liable for indirect, incidental,
special, exemplary, or consequential loss, or for loss of data, profits, goodwill, or
business, arising from use of the app. Our total liability for any claim relating to the
app will not exceed the amount you paid for the app (the app is currently free, so zero)
or the minimum amount required by law, whichever is greater. Nothing in these terms
limits liability that cannot be limited by law, including liability for fraud, wilful
misconduct, or death or personal injury caused by negligence.</p>
<h2>13. Responsibility for claims</h2>
<p>To the extent permitted by law, you
agree to be responsible for claims, losses, and expenses arising from your unlawful use
of the app, your breach of these terms, or your infringement of another party's rights
through content you process. This does not apply to the extent a responsibility cannot be
assumed under the law that applies to you.</p>
<h2>14. Termination</h2>
<p>You may stop using the app at any time by uninstalling it. We may withdraw the app from
distribution (for example, stop offering it in a store). If you are in material breach of
these terms, your licence ends automatically. Sections that by their nature should
survive (including 8, 11, 12, 13, and 15) survive termination.</p>
<h2>15. Governing law and disputes</h2>
<p>These terms are intended to be governed by the laws of Malaysia, subject to mandatory
consumer protections in the jurisdiction where you live. The courts of that jurisdiction
may have non-waivable rights over disputes.</p>
<h2>16. Changes to these terms</h2>
<p>We may update these terms when the app or its distribution changes. When they take
effect, the effective date will be shown here and the change will be recorded in the
<a href="../changelog/">policy changelog</a>. Material changes will be signposted on this
page. Continued use of the app after the effective date means you accept the updated
terms; if you do not agree, stop using the app.</p>
<h2>17. Contact</h2>
<p>Questions about these terms: <strong>${publisher}</strong>,
<a href="mailto:${contact}">${contact}</a>. Legal identity details are provided where
required by law — see the <a href="../legal/imprint/">legal imprint</a>.</p>`,
  }),
);

write(
  "security/index.html",
  page({
    title: "ADB Brain Security Overview",
    subtitle: "Security posture and reporting for ADB Brain.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>Roles</h2>
<p>ADB Brain is a client for a backend that you or your organization operate. The security
of the backend, its data, its users, and its AI providers is controlled by that operator.
${publisher} publishes the client app and this trust center; it does not operate a central
ADB Brain service.</p>
<h2>App-level practices</h2>
<ul>
  <li><strong>Transport:</strong> use HTTPS/WSS backends where possible. On first contact
  with a backend the app shows its certificate fingerprint; after you confirm it, the
  fingerprint is pinned (trust on first use) and a later change triggers a warning instead
  of a silent reconnect.</li>
  <li><strong>Local data minimisation:</strong> the app stores only limited data on your
  device — active user ID, preferences, composer drafts, saved backend connections and
  pinned fingerprints, the demo flag, and local diagnostic logs. See the
  <a href="../cookies/">cookies and local storage notice</a> for the exact list.</li>
  <li><strong>No analytics:</strong> the app contains no third-party analytics or
  advertising SDKs. The only third-party network requests the client makes by itself are
  the font/image assets described in the privacy policy.</li>
  <li><strong>Content security policy:</strong> the packaged app runs with a restrictive
  content security policy that limits scripts, connections, and frames to approved origins.</li>
  <li><strong>Demo mode:</strong> the built-in Try demo uses bundled sample data and makes
  no backend connections, so it can be exercised without touching real data.</li>
  <li><strong>Updates:</strong> keep the app and your platform's web runtime (WebView2 on
  Windows, the system webview on mobile) up to date to receive security fixes.</li>
</ul>
<h2>Out of scope for us</h2>
<p>We do not control and do not secure the backend you connect to, the infrastructure it
runs on, or the AI providers it uses. Backend operators should apply their own access
control, encryption, backup, and monitoring practices.</p>
<h2>No certification claims</h2>
<p>We do not claim SOC 2, ISO 27001, HIPAA, PCI DSS, GDPR certification, or any similar
certification or attestation. The app is not represented as "100% secure." Statements on
this page describe the app's design, not an audited guarantee.</p>
<h2>Reporting and incidents</h2>
<p>Report suspected vulnerabilities to <a href="mailto:${contact}">${contact}</a>; see the
<a href="../security/disclosure/">vulnerability disclosure policy</a> for scope and what
to include. If we become aware of a security issue affecting the app itself, we will
publish an advisory on the <a href="../changelog/">policy changelog</a> where users need
to act.</p>`,
  }),
);

write(
  "security/disclosure/index.html",
  page({
    title: "ADB Brain Vulnerability Disclosure",
    subtitle: "How to report a security issue.",
    base: "../../",
    version: "1.0", effective: effDate,
    body: `<h2>Reporting a vulnerability</h2>
<p>Email <a href="mailto:${contact}">${contact}</a> with a description of the issue,
reproduction steps, the affected app version and platform, the impact you observed, and
any supporting material (screenshots, logs). Include a way to reach you so we can follow
up.</p>
<h2>Scope</h2>
<p><strong>In scope:</strong> the ADB Brain client app on any platform (Windows, macOS,
iOS/iPadOS, Android, HarmonyOS, web/PWA) and this trust/release website.</p>
<p><strong>Out of scope:</strong> backends operated by you or third parties (their
operators are responsible for them); third-party services the app relies on (Microsoft
Store and runtime, font/image CDNs, AI providers) — report those to their own vendors;
social engineering, physical attacks, denial of service, and reports that require access
to data that is not yours.</p>
<h2>What to expect</h2>
<p>This is a good-faith disclosure process, <strong>not a bug bounty</strong> — no payment
is offered. We aim to acknowledge reports on a best-effort basis within a few business
days, triage the issue, and coordinate a fix and disclosure timing with you. Please do
not publicly disclose an unresolved issue without coordination.</p>
<h2>Safe harbour</h2>
<p>We intend to treat good-faith research that follows this policy as authorised and not
pursue legal action for it. If you are unsure whether a test falls in scope, contact us
first and we will confirm before you proceed.</p>
<h2>Supported versions</h2>
<p>Please report issues against the latest published version of the app where possible.
Fixes are delivered through the distribution channel you installed from (for example, the
Microsoft Store).</p>`,
  }),
);

write(
  "ai/index.html",
  page({
    title: "ADB Brain AI and Model Use",
    subtitle: "How AI features and model providers relate to the app.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>Roles</h2>
<p>Three roles matter for AI features:</p>
<ul>
  <li><strong>${publisher} (the Publisher)</strong> — publishes the ADB Brain client. It
  does not operate a backend and does not run AI models.</li>
  <li><strong>The backend operator</strong> — you or your organization, whoever runs the
  backend the app connects to. The operator chooses whether AI features are enabled and
  which AI providers (cloud or local) are used.</li>
  <li><strong>The AI provider</strong> — the upstream model service, if the operator's
  backend uses one. Its terms govern its own data practices.</li>
</ul>
<h2>What the app does with AI</h2>
<p>The app is a chat client: your prompts and conversation content are sent to the
backend you configure, and the app renders whatever the backend returns — messages,
summaries, and retrieval (RAG) status. Whether a large language model is involved, and
which one, is decided by the backend operator.</p>
<p>The backend you connect to may additionally offer features such as document retrieval,
summarisation, or agent/task processing. Those run on the backend, under the operator's
control. The current app interface does not expose agent-task controls; features like
document ingestion are used through the operator's own interface or API.</p>
<p><strong>Placeholders in the current build:</strong> some composer controls — model
pickers, reasoning-mode buttons, and attachment chips — are interface previews. They are
local-only and send nothing: selecting a model name does not contact that provider, and
selected files are not uploaded.</p>
<h2>Accuracy and human review</h2>
<p>AI outputs may be inaccurate, incomplete, biased, or unsuitable for your purpose, and
may appear confident when wrong. Review outputs before relying on them. The app does not
provide legal, medical, financial, or other professional advice. You remain responsible
for what you do with the output.</p>
<h2>Training, retention, and providers</h2>
<p>We do not promise that a third-party AI provider will not train on data unless that
provider contractually guarantees it — and we cannot bind providers we do not control.
Whether prompts are retained, logged, or used for training depends on the backend
operator's configuration and the provider's terms. Review both. Demo mode uses bundled
sample data and makes no backend or AI-provider calls at all.</p>
<h2>Availability</h2>
<p>AI features depend on the backend you connect to and its providers; they may change,
be unavailable, or be switched off by the operator at any time. The app remains usable
for local features (demo mode, drafts, preferences) regardless.</p>`,
  }),
);

write(
  "subprocessors/index.html",
  page({
    title: "ADB Brain Subprocessors and Third Parties",
    subtitle: "Third-party services relevant to the app.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>Roles</h2>
<p>${publisher} publishes the client and does not operate a central backend. The backend
you connect to, and any AI providers, databases, or hosting it uses, are controlled by
you or the backend operator — <strong>not</strong> by ${publisher} as its subprocessors.
Those are the operator's subprocessors; ask the operator for their list.</p>
<h2>Third parties involved at the app/publisher level</h2>
<ul>
  <li><strong>Microsoft (Windows channel)</strong> — the Microsoft Store distributes and
  re-signs the Windows package, and the WebView2 runtime provides the rendering runtime,
  under Microsoft's terms and
  <a href="https://privacy.microsoft.com/privacystatement">privacy statement</a>. If the
  app is later distributed through Apple App Store, Google Play, or Huawei AppGallery,
  those stores act in the same distribution role under their own policies.</li>
  <li><strong>GitHub</strong> — this trust/release website is hosted on GitHub Pages, and
  any packages we publish ourselves are distributed as GitHub Release assets. The static
  site carries no trackers or forms.</li>
</ul>
<p><strong>The current app build makes no third-party network requests of its own.</strong>
Fonts and user-interface assets are bundled locally, and there is no analytics or
advertising SDK. Earlier versions loaded the Lato font from <code>fonts.cdnfonts.com</code>
and used <code>primefaces.org</code> for demonstration screens and an example upload
control; those requests could disclose your IP address and browser/WebView user agent to
those services. They are recorded here for the history of earlier versions.</p>
<p>The app contains no third-party analytics or advertising SDKs, and we do not sell
personal information.</p>
<h2>How this list stays accurate</h2>
<p>This is the authoritative, current list of third-party services the app contacts by
itself. It is reviewed whenever the app's external requests change, and material changes
are recorded in the <a href="../changelog/">policy changelog</a>.</p>
<p>Adding a new third-party dependency — a CDN, font, API, search, analytics, telemetry,
or similar service — requires review and approval before it ships, so this page and the
<a href="../privacy/">privacy policy</a> are updated in the same release. If a future
version of the app needs an additional third-party service for full functionality, it
will be disclosed here before it is used — never added silently. If what you read here
and what the app actually does ever appear to diverge, tell us at
<a href="mailto:${contact}">${contact}</a>; we would treat that as a defect to correct.</p>
<p>Contact <a href="mailto:${contact}">${contact}</a> with questions.</p>`,
  }),
);

write(
  "cookies/index.html",
  page({
    title: "ADB Brain Cookies and Local Storage",
    subtitle: "What the app stores on your device.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>What the app stores on your device</h2>
<p>The app uses your device's web storage (local storage, and session storage for the
demo flag). It does not set first-party advertising or analytics cookies. Exact keys as
of this build:</p>
<table>
  <thead><tr><th>Key</th><th>Storage</th><th>Purpose</th><th>Until</th></tr></thead>
  <tbody>
    <tr><td><code>adb-brain:preferences</code></td><td>Local</td><td>Theme, language, and
    layout preferences</td><td>Cleared or app uninstalled</td></tr>
    <tr><td><code>activeUserId</code></td><td>Local</td><td>The active user selected on
    this device</td><td>Cleared or app uninstalled</td></tr>
    <tr><td><code>adb-brain:composer-draft:…</code></td><td>Local</td><td>Unsent message
    drafts per conversation. <strong>Drafts may contain personal or confidential
    content.</strong></td><td>Message sent, draft cleared, or app uninstalled</td></tr>
    <tr><td><code>adb-brain:backend-connections</code></td><td>Local</td><td>Saved backend
    endpoints you chose</td><td>Cleared or app uninstalled</td></tr>
    <tr><td><code>adb-brain:fingerprint-trust</code></td><td>Local</td><td>Pinned backend
    certificate fingerprints (trust on first use)</td><td>Cleared or app uninstalled</td></tr>
    <tr><td><code>adb-brain:runtime-api-base-url</code></td><td>Local</td><td>Manually
    entered backend URL override</td><td>Cleared or app uninstalled</td></tr>
    <tr><td><code>adb-brain-demo-mode</code></td><td><strong>Session</strong></td><td>Flag
    that the Try demo session is active</td><td>Browser/app session ends</td></tr>
  </tbody>
</table>
<p>Key names may change between versions; the categories above are what matters. See the
<a href="../privacy/">privacy policy</a> for what this data is used for.</p>
<h2>Cookies, tokens, and the backend</h2>
<p>The app itself does not set authentication cookies. The backend you configure may set
cookies or tokens under that operator's policy — those are the operator's, not ours. The
app identifies you to the backend with your active user ID on requests and on its live
connection.</p>
<h2>Web/PWA build</h2>
<p>The web/PWA build may register a service worker to cache app assets for offline use.
That cache holds application files, not your conversations. Packaged desktop and mobile
builds do not use a service worker.</p>
<h2>Clearing data</h2>
<ul>
  <li><strong>Desktop/mobile app:</strong> clear the app's data in your system settings,
  or uninstall the app, to remove everything in the table.</li>
  <li><strong>Web:</strong> use your browser's site-data controls for this site's origin.</li>
  <li><strong>Backend data:</strong> contact the backend operator — we cannot delete data
  we never receive.</li>
</ul>`,
  }),
);

write(
  "licenses/index.html",
  page({
    title: "ADB Brain Open-Source Licenses and Notices",
    subtitle: "Third-party components and license information.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>Open-source components</h2>
<p>ADB Brain is built from open-source components, each under its own licence. The list
below reflects the current build and is illustrative, not exhaustive:</p>
<ul>
  <li><strong>Application framework and UI:</strong> Angular, RxJS, Zone.js, PrimeNG,
  PrimeIcons, PrimeUI themes, Tailwind CSS, Floating UI, chart.js, TipTap (editor)
  and its extensions, ngx-tiptap, tiptap-markdown, i18next (with browser language
  detection and HTTP backend), UUID.</li>
  <li><strong>Content and safety:</strong> marked (Markdown rendering), DOMPurify (HTML
  sanitisation).</li>
  <li><strong>Desktop shell and native:</strong> Tauri (Rust), tauri-plugin-log, and the
  Rust crates it uses (including serde, serde_json, log, and mdns-sd for local-network
  discovery).</li>
  <li><strong>Live connection:</strong> STOMP-over-WebSocket client (@stomp/rx-stomp).</li>
  <li><strong>Font:</strong> Lato (SIL Open Font License), bundled locally as a WOFF
  asset together with its licence text (<code>OFL.txt</code>) — no font is fetched from a
  third-party CDN at runtime.</li>
  <li><strong>This website:</strong> marked (Markdown rendering for the privacy policy).</li>
</ul>
<p>Each component remains under the terms of its own licence; where an open-source
licence grants rights, those licences — not this page — govern them.</p>
<h2>Full notices for a specific version</h2>
<p>Complete third-party notices and SBOM/licence information for a specific shipped
version are available on request via <a href="mailto:${contact}">${contact}</a>, and will
accompany release artifacts when release assets are published (see
<a href="../releases/">releases</a>). Where a release includes licence notices for its
artifact, those notices are authoritative for that version.</p>`,
  }),
);

write(
  "accessibility/index.html",
  page({
    title: "ADB Brain Accessibility",
    subtitle: "Accessibility approach and contact.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>Our approach</h2>
<p>ADB Brain aims to follow the Web Content Accessibility Guidelines (WCAG) 2.1 at level
AA where practical, including:</p>
<ul>
  <li>full keyboard operability for core flows (navigation, conversations, composer,
  settings);</li>
  <li>readable colour contrast and visible focus states;</li>
  <li>scalable text and responsive layouts that adapt to different window sizes and
  screen densities; and</li>
  <li>semantic structure and labels intended to work with screen readers.</li>
</ul>
<h2>Platform context and known limitations</h2>
<p>The app runs inside a platform web view — WebView2 on Windows, the system web view on
mobile platforms — so rendering and assistive-technology behaviour can vary by platform
and runtime version. Some built-in demonstration screens come from third-party UI
templates and may not meet the same standards as the core product screens. No formal
accessibility audit or conformance certification is claimed; this statement describes
intentions and current practice, not a certified result.</p>
<h2>Feedback</h2>
<p>If you encounter a barrier, contact <a href="mailto:${contact}">${contact}</a> with the
app version, platform, the screen where it occurred, and the steps to reproduce it. We
will acknowledge feedback on a best-effort basis and prioritise fixes that block core
tasks.</p>`,
  }),
);

write(
  "dpa/index.html",
  page({
    title: "ADB Brain Data Processing Addendum",
    subtitle: "DPA information for organizations.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>What a DPA is</h2>
<p>A Data Processing Addendum is the contract an organisation wants when a vendor
processes personal data on its behalf. Whether one is needed here depends on the roles:</p>
<ul>
  <li><strong>Backend end-user data</strong> — conversations, messages, prompts, and
  anything stored on a backend — is controlled by the backend operator. The operator is
  the controller (or processor for its own customers) for that data.</li>
  <li><strong>${publisher}</strong> publishes the client app. In the normal case we do not
  receive, store, or process your backend's end-user data at all, because the app talks
  only to the backend you operate. Where that holds, there is little or nothing for us to
  add as a processor.</li>
  <li><strong>Organisation-facing data</strong> — if your organisation contacts us
  (support, procurement, security review), we handle that correspondence as described in
  the <a href="../privacy/">privacy policy</a>.</li>
</ul>
<h2>Availability</h2>
<p>A DPA or similar addendum can be discussed on request for organisations that need one
as part of procurement. Contact <a href="mailto:${contact}">${contact}</a> with your
requirements and the roles you need documented. A standard DPA template is not
published; this page does not itself create a DPA, and no addendum is in effect until it
is signed by both parties.</p>`,
  }),
);

write(
  "enterprise/index.html",
  page({
    title: "ADB Brain Enterprise & Security Pack",
    subtitle: "Information for security and procurement reviews.",
    base: "../",
    version: "1.0", effective: effDate,
    body: `<h2>What we can provide on request</h2>
<p>For security questionnaires, procurement, or vendor review, contact
<a href="mailto:${contact}">${contact}</a> and we can supply, on a best-effort basis:</p>
<ul>
  <li>responses to your security questionnaire;</li>
  <li>a plain-language architecture and data-flow summary of the client (what the app
  stores locally, what it sends to your backend, and what third-party requests it makes);</li>
  <li>the current <a href="../subprocessors/">subprocessor/third-party list</a> and
  <a href="../privacy/">privacy policy</a>;</li>
  <li>the <a href="../security/">security overview</a> and
  <a href="../security/disclosure/">vulnerability disclosure policy</a>;</li>
  <li>release checksums and SBOM/licence notices for a specific version when available
  (see <a href="../licenses/">licenses</a> and <a href="../releases/">releases</a>); and</li>
  <li>discussion of a <a href="../dpa/">data processing addendum</a> where roles require
  one.</li>
</ul>
<h2>What this pack is not</h2>
<p>It is not a certification, attestation, warranty, or service-level agreement. We hold
no SOC 2, ISO 27001, or similar certification, and nothing in the pack changes the terms
of any signed agreement. The pack is provided on request, case by case.</p>`,
  }),
);

write(
  "legal/copyright/index.html",
  page({
    title: "ADB Brain Copyright & IP Notice",
    subtitle: "Copyright, names, and takedown contact.",
    base: "../../",
    version: "1.0", effective: effDate,
    body: `<h2>Copyright</h2>
<p>Copyright © 2026 ${publisher}. The ADB Brain application, its original code and
artwork, and the content of this website (text, design, and layout) are protected by
copyright. All rights reserved except where an open-source licence says otherwise.</p>
<h2>Open-source components</h2>
<p>The app is built from open-source components. Each component remains under the terms
of its own licence, which prevail for that component — see
<a href="../../licenses/">open-source licenses and notices</a>.</p>
<h2>Names and marks</h2>
<p><strong>ADB Brain</strong> and <strong>${publisher}</strong> are used as the product
name and trade name of this software. No trademark registration is asserted on this
page; any rights in these names are those provided by applicable law. Store listings may
display the app under a shorter display name (for example, <strong>ADB</strong> on the
Microsoft Store).</p>
<h2>Notices and takedown</h2>
<p>If you believe content on this site or in the app infringes your rights, email
<a href="mailto:${contact}">${contact}</a> with: a description of the work you believe is
infringed, where it appears (page URL or app screen), your contact details, and a
good-faith statement that the use is not authorised. We will review notices on a
best-effort basis and may follow up for verification. For copies distributed through an
app store, that store's own complaint process also applies.</p>
<h2>Documentation and corrections</h2>
<p>Documentation and legal corrections may be submitted as pull requests to the public
release repository.</p>`,
  }),
);

write(
  "legal/export/index.html",
  page({
    title: "ADB Brain Export & Sanctions Notice",
    subtitle: "Export control and sanctions considerations.",
    base: "../../",
    version: "1.0", effective: effDate,
    body: `<h2>Why this notice exists</h2>
<p>ADB Brain is software distributed internationally through app stores and, in future,
direct downloads and the web. Export control, sanctions, and trade laws — including those
of the Publisher's jurisdiction and of any country from which downloads are served — may
apply to obtaining and using software across borders.</p>
<h2>Your responsibilities</h2>
<p>If receiving, downloading, or using this software would violate the laws that apply to
you (for example, embargo or sanctions restrictions, or restrictions on receiving
foreign software), do not download or use it. You are responsible for determining
whether the laws of your jurisdiction permit you to obtain and use the app.</p>
<h2>What this app contains</h2>
<p>The app is a general-purpose client application. This notice does not assert any
export classification, licence exemption, or controlled-technology status — specific
classification decisions are pending review and will be recorded here if required.</p>
<h2>Availability by region</h2>
<p>Each distribution channel decides which regions it makes an app available in. If the
app is not offered in your region through a store, that reflects the store's own
distribution and compliance decisions.</p>
<h2>Contact</h2>
<p>Questions about this notice: <a href="mailto:${contact}">${contact}</a>.</p>
<p>Export classification and applicable-jurisdiction decisions for this software are
recorded as open items and will be published here if they become required.</p>`,
  }),
);

write(
  "support/index.html",
  page({
    title: "ADB Brain Support & Contact",
    subtitle: "Support, privacy, legal, and security contacts.",
    base: "../",
    body: `<h2>Contact</h2>
<p>Email <a href="mailto:${contact}">${contact}</a> for support, privacy, legal, or security questions. Include the app version, the platform and channel you installed from (for example, Microsoft Store on Windows), and steps to reproduce where relevant.</p>
<p>Support is provided on a best-effort basis. For data stored on a backend, contact that backend's operator.</p>
<p>Other public documents: <a href="../privacy/">Privacy Policy</a> ·
<a href="../legal/">Legal &amp; trust</a> ·
<a href="../legal/imprint/">Legal imprint</a> ·
<a href="../security/disclosure/">Vulnerability disclosure</a></p>`,
  }),
);

write(
  "changelog/index.html",
  page({
    title: "ADB Brain Policy Changelog",
    subtitle: "Effective dates and updates to public documents.",
    base: "../",
    body: `<h2>Policy changelog</h2>
<ul>
  <li><strong>2026-12-24</strong> — Privacy Policy updated to <strong>version 1.3</strong>
  (fact-swap): with the CDN-free, demo-split build confirmed in the Microsoft Store,
  section 3 now states that current versions bundle their assets locally and make
  <strong>no third-party content-delivery requests of their own</strong> — earlier
  versions' font/CDN usage is retained as history. The sharing section, the
  <a href="../subprocessors/">subprocessors page</a>, and the
  <a href="../licenses/">licenses page</a> (Lato now bundled locally with its
  <code>OFL.txt</code>) were updated to match. Version 1.2 is retained in the
  <a href="../privacy/archive/">archive</a>.</li>
  <li><strong>2026-12-24</strong> — <strong>All remaining documents published as live,
  version 1.0, effective 2026-12-24</strong> (human approval; every page now carries a
  version and effective date): Terms of Service/EULA, security overview, vulnerability
  disclosure, AI and model-use disclosure, subprocessors and third parties, cookies and
  local storage, open-source licenses, release &amp; support policy, accessibility
  statement, legal imprint, copyright &amp; IP notice, export &amp; sanctions notice, DPA
  (available on request), enterprise pack (available on request), and the five platform
  privacy supplements — Windows (Microsoft Store), Apple (iOS/iPadOS), Android (Google
  Play), Huawei (AppGallery), and Web/PWA. Draft banners removed after a wording safety
  review; editorial "pending legal review" notes removed. The Terms are informational —
  Microsoft's Standard Application License Terms govern Microsoft Store installs. No
  draft pages remain on this site.</li>
  <li><strong>2026-12-22</strong> — Privacy Policy updated to <strong>version 1.2</strong>:
  third-party disclosure wording made adaptive. The policy and the
  <a href="../subprocessors/">subprocessors page</a> now state that the subprocessor list
  is the authoritative current record, that adding any new third-party dependency (CDN,
  font, API, search, analytics, and similar) requires review and approval before it
  ships, and that any future service needed for full functionality will be disclosed
  before use rather than added silently. Version 1.1 is retained in the
  <a href="../privacy/archive/">archive</a>. No change to what data the app processes.</li>
  <li><strong>2026-12-22</strong> — Two P2 notices added as drafts: the
  <a href="../legal/copyright/">copyright &amp; IP notice</a> (including a takedown contact
  and open-source licence pointer) and the
  <a href="../legal/export/">export &amp; sanctions notice</a> (with classification
  decisions recorded as pending). Drafts remain non-binding.</li>
  <li><strong>2026-12-21</strong> — Privacy policy <strong>archive</strong> published
  (version 1.0 of 2026-12-09 retained at <a href="../privacy/archive/">/privacy/archive/</a>).
  Five <strong>platform supplements</strong> added as drafts — Windows (Microsoft Store,
  live channel), Apple, Android, Huawei, and Web/PWA — prepared for those distribution
  channels. <strong>Release &amp; support policy</strong> added as a draft. The privacy
  policy now cross-links the archive (non-material link addition; version and effective
  date unchanged). Drafts remain non-binding.</li>
  <li><strong>2026-12-17</strong> — Draft terms updated to record the acceptance model for
  Store installs (Microsoft's Standard Application License Terms apply; these terms are
  informational). Trust-center decisions recorded: contact address unchanged, DPA/enterprise
  offered case-by-case on request, legal imprint remains a placeholder pending required
  identity details. Drafts remain non-binding.</li>
  <li><strong>2026-12-16</strong> — Privacy Policy updated to <strong>version 1.1</strong>:
  data map corrected against the current app build (no document upload or agent-task
  transmission in the client, session-only demo flag, expanded third-party requests),
  wording made platform-neutral for all distribution channels. Draft trust pages (terms,
  security, vulnerability disclosure, AI, subprocessors, cookies, licenses, accessibility,
  DPA, enterprise) expanded into review-ready documents; legal imprint page added as a
  draft. Drafts remain non-binding.</li>
  <li><strong>2026-12-09</strong> — Privacy Policy effective.</li>
  <li><strong>2026-12-10</strong> — Public publisher identity set to ${publisher}; contact moved to <a href="mailto:${contact}">${contact}</a>; trust pages added as drafts.</li>
</ul>
<p>Every document on this site carries a version number and effective date; nothing is
published without one. This changelog is the authoritative record of every change to the
documents and to the disclosed third-party service list.
Contact <a href="mailto:${contact}">${contact}</a> for the current version.</p>`,
  }),
);

fs.writeFileSync(path.join(root, ".nojekyll"), "");

console.log("built public release + trust site at", root);
