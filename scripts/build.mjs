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

const sourcePath = path.join(root, "content", "privacy.md");
let policyMarkdown = fs.readFileSync(sourcePath, "utf8");
policyMarkdown = policyMarkdown.replace(
  /^> \*\*Published URL[\s\S]*?\n\n/m,
  "",
);
policyMarkdown = policyMarkdown.replace(
  /^> \*\*Publishing note[\s\S]*?\n\n/m,
  "",
);
policyMarkdown = policyMarkdown.replace(
  /^# ADB Brain Privacy Policy\n\n/,
  "",
);
policyMarkdown = policyMarkdown.replace(
  /^\*\*Effective date:\*\*.*\n\n/,
  "",
);

const policyHtml = marked.parse(policyMarkdown);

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
main { background:var(--panel); padding:2rem 1.5rem; margin:1.5rem 1rem; border:1px solid var(--line); border-radius:14px; }
h2 { margin-top:2rem; font-size:1.3rem; }
h3 { margin-top:1.5rem; }
code { background:#f1f5f9; padding:.1rem .3rem; border-radius:4px; }
blockquote { border-left:4px solid #10b981; margin:1rem 0; padding:.5rem 1rem; background:var(--accent-soft); }
ul, ol { padding-left:1.35rem; }
.cards { display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:1rem; margin:1.25rem 0; }
.card { display:block; padding:1rem 1.1rem; border:1px solid var(--line); border-radius:12px; text-decoration:none; color:inherit; background:var(--panel); }
.card strong { display:block; margin-bottom:.25rem; }
.card span { color:var(--muted); font-size:.92rem; }
.card:hover { border-color:var(--accent); }
.note { padding:1rem 1.1rem; border:1px solid var(--line); border-radius:12px; background:var(--accent-soft); }
.draft { padding: .9rem 1.1rem; border:1px solid #f59e0b; border-radius:12px; background:#fffbeb; color:#78350f; margin-bottom:1.25rem; }
.status { display:inline-block; font-size:.72rem; letter-spacing:.04em; text-transform:uppercase; padding:.12rem .45rem; border-radius:999px; background:#e2e8f0; color:#475569; margin-left:.35rem; }
.status.live { background:#d1fae5; color:#065f46; }
.status.draft { background:#fef3c7; color:#92400e; }
footer { padding:1.5rem; color:var(--muted); font-size:.9rem; text-align:center; }
footer a { color:inherit; }
@media (prefers-color-scheme: dark) {
  body { background:#020617; color:#e2e8f0; }
  main { background:#0f172a; border-color:#1e293b; }
  code { background:#1e293b; }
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

function page({ title, subtitle, body, base = "", draft = false }) {
  const home = base || "./";
  const draftBanner = draft
    ? `<div class="draft"><strong>Draft — pending legal review.</strong> This page is not yet a binding policy or agreement. Contact <a href="mailto:${contact}">${contact}</a> for the current version.</div>`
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
  <strong>Privacy Policy is live.</strong> Terms/EULA, security, vulnerability disclosure, AI/model-use, subprocessors, cookies/local storage, licensing, accessibility, DPA, and enterprise pages are drafts pending legal review. Contact <a href="mailto:${contact}">${contact}</a> for a current copy or questions.
</div>`,
  }),
);

write(
  "privacy/index.html",
  page({
    title: "ADB Brain Privacy Policy",
    subtitle: "Effective date: 2026-12-09",
    base: "../",
    body: policyHtml,
  }),
);

write(
  "releases/index.html",
  page({
    title: "ADB Brain Releases",
    subtitle: "Published packages, release assets, and signing notes.",
    base: "../",
    body: `<h2>Published packages</h2>
<p>ADB Brain packages are published as <a href="https://github.com/tkh-apps/adb-brain-releases/releases">GitHub Release assets</a>. The Windows app is distributed through the Microsoft Store; the Store re-signs the MSIX after certification.</p>
<p>Store packages are delivered by Microsoft after certification. Direct-download installers are not currently offered as trusted downloads. If direct distribution is added, artifacts, checksums, SBOM/license notices, update manifests, and signing details will be published here.</p>
<h2>Release integrity</h2>
<p>Release notes and checksums are published with each release. Do not install an artifact from an untrusted mirror.</p>`,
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
<p>Privacy is live. Other documents are drafts pending legal review; they are not yet binding. Contact <a href="mailto:${contact}">${contact}</a> for the current version.</p>
<ul>
  <li><a href="../privacy/">Privacy Policy</a> <span class="status live">Live</span></li>
  <li><a href="../terms/">Terms of Service / EULA</a> <span class="status draft">Draft</span></li>
  <li><a href="../security/">Security overview</a> <span class="status draft">Draft</span></li>
  <li><a href="../security/disclosure/">Vulnerability disclosure</a> <span class="status draft">Draft</span></li>
  <li><a href="../ai/">AI and model-use disclosure</a> <span class="status draft">Draft</span></li>
  <li><a href="../subprocessors/">Subprocessors and third parties</a> <span class="status draft">Draft</span></li>
  <li><a href="../cookies/">Cookies and local storage</a> <span class="status draft">Draft</span></li>
  <li><a href="../licenses/">Open-source licenses and notices</a> <span class="status draft">Draft</span></li>
  <li><a href="../accessibility/">Accessibility statement</a> <span class="status draft">Draft</span></li>
  <li><a href="../dpa/">Data Processing Addendum</a> <span class="status draft">On request</span></li>
  <li><a href="../enterprise/">Enterprise/security pack</a> <span class="status draft">On request</span></li>
  <li><a href="../support/">Support and contact</a> <span class="status live">Live</span></li>
  <li><a href="../changelog/">Policy changelog</a> <span class="status live">Live</span></li>
</ul>`,
  }),
);

write(
  "terms/index.html",
  page({
    title: "ADB Brain Terms of Service / EULA",
    subtitle: "Draft terms for the ADB Brain desktop application.",
    base: "../",
    draft: true,
    body: `<h2>1. Draft status</h2>
<p>These terms are a draft and are not yet in effect. They are being reviewed before publication. The current privacy policy is the only live legal document.</p>
<h2>2. The app</h2>
<p>ADB Brain is a desktop client for a backend that you or your organization operate. ${publisher} publishes the client; it does not operate a central backend or control the backend you select. The built-in Try demo uses bundled sample data.</p>
<h2>3. Acceptable use</h2>
<p>Do not use the app to break the law, infringe rights, distribute malware, attack systems, or access data without authorization. You are responsible for the backend you connect to and the content you process.</p>
<h2>4. AI outputs</h2>
<p>AI and agent outputs may be inaccurate, incomplete, or unsuitable. You must review outputs before relying on them. The app does not provide legal, medical, financial, or other professional advice.</p>
<h2>5. No warranty</h2>
<p>The app is provided “as is” and “as available,” without warranties to the extent permitted by law. Mandatory consumer rights are not excluded.</p>
<h2>6. Limitation of liability</h2>
<p>To the extent permitted by law, ${publisher} is not liable for indirect, incidental, special, or consequential loss, or for loss of data, profits, or business, arising from use of the app. Nothing in these terms limits liability that cannot be limited by law.</p>
<h2>7. Governing law</h2>
<p>These terms are intended to be governed by the laws of Malaysia, subject to mandatory consumer protections in your jurisdiction. Final wording is pending legal review.</p>
<h2>8. Changes and contact</h2>
<p>We may update these terms; the effective date will be shown when they take effect. Contact <a href="mailto:${contact}">${contact}</a>.</p>`,
  }),
);

write(
  "security/index.html",
  page({
    title: "ADB Brain Security Overview",
    subtitle: "Security posture and reporting for ADB Brain.",
    base: "../",
    draft: true,
    body: `<h2>Security overview</h2>
<p>ADB Brain is a client for a backend that you or your organization operate. The security of the backend, its data, and its AI providers is controlled by that operator.</p>
<h2>App-level practices</h2>
<ul>
  <li>Use HTTPS/WSS backends where possible; the app supports backend trust fingerprints.</li>
  <li>Store only limited data locally: active user ID, preferences, composer drafts, backend/trust records, demo flag, and diagnostic logs.</li>
  <li>Do not include third-party analytics or advertising SDKs.</li>
  <li>Keep the app and WebView2 runtime updated.</li>
</ul>
<h2>No certification claims</h2>
<p>We do not claim SOC 2, ISO 27001, HIPAA, PCI DSS, or similar certification. The app is not represented as “100% secure.”</p>
<h2>Reporting</h2>
<p>Report suspected vulnerabilities to <a href="mailto:${contact}">${contact}</a>. See the <a href="../security/disclosure/">vulnerability disclosure policy</a>.</p>`,
  }),
);

write(
  "security/disclosure/index.html",
  page({
    title: "ADB Brain Vulnerability Disclosure",
    subtitle: "How to report a security issue.",
    base: "../../",
    draft: true,
    body: `<h2>Reporting a vulnerability</h2>
<p>Email <a href="mailto:${contact}">${contact}</a> with a description, reproduction steps, affected version, and any supporting material. Do not access other users' data, disrupt services, or test the backend without authorization.</p>
<h2>Scope and expectations</h2>
<p>This is a good-faith disclosure process, not a bug bounty. We will acknowledge reports on a best-effort basis and coordinate disclosure. Do not publicly disclose an unresolved issue without coordination. Final safe-harbor wording is pending legal review.</p>`,
  }),
);

write(
  "ai/index.html",
  page({
    title: "ADB Brain AI and Model Use",
    subtitle: "How AI features and model providers relate to the app.",
    base: "../",
    draft: true,
    body: `<h2>AI features</h2>
<p>ADB Brain provides chat, retrieval, summarization, and agent-task features. Prompts, documents, and related content are sent to the backend you configure. That backend may use cloud or local AI providers; the backend operator controls those providers and their data practices.</p>
<h2>Accuracy and human review</h2>
<p>AI outputs may be inaccurate, incomplete, biased, or unsuitable. Review outputs before relying on them. The app does not provide legal, medical, financial, or other professional advice.</p>
<h2>Training and retention</h2>
<p>We do not promise that a third-party AI provider will not train on data unless that provider contractually guarantees it. Check the backend operator's and provider's terms. Demo mode uses bundled sample data and no backend.</p>`,
  }),
);

write(
  "subprocessors/index.html",
  page({
    title: "ADB Brain Subprocessors and Third Parties",
    subtitle: "Third-party services relevant to the app.",
    base: "../",
    draft: true,
    body: `<h2>Roles</h2>
<p>${publisher} publishes the client and does not operate a central backend. The backend you connect to, and any AI providers it uses, are controlled by you or the backend operator — not by ${publisher} as subprocessors.</p>
<h2>App-level third parties</h2>
<ul>
  <li><strong>Microsoft Store / WebView2</strong> — distribution and the Windows web runtime, under Microsoft's terms and privacy statement.</li>
  <li><strong>fonts.cdnfonts.com</strong> — the app loads the Lato font from this CDN; the request may disclose your IP address and user agent.</li>
  <li><strong>primefaces.org</strong> — the app may preconnect to this host for related assets.</li>
</ul>
<p>Contact <a href="mailto:${contact}">${contact}</a> for updates. This page is a draft pending legal review.</p>`,
  }),
);

write(
  "cookies/index.html",
  page({
    title: "ADB Brain Cookies and Local Storage",
    subtitle: "What the app stores on your device.",
    base: "../",
    draft: true,
    body: `<h2>Local storage</h2>
<p>The desktop app uses local storage for the active user ID, theme/language preferences, composer drafts, backend connection and trust records, and the demo-mode flag. Composer drafts may contain personal or confidential content.</p>
<h2>Cookies and analytics</h2>
<p>The app does not include third-party analytics or advertising SDKs. The web/PWA build may use a service worker for offline assets. A backend you configure may set cookies or tokens under that operator's policy.</p>
<h2>Clearing data</h2>
<p>Clear the app's data or uninstall it to remove local storage. Contact the backend operator for data stored on the backend.</p>`,
  }),
);

write(
  "licenses/index.html",
  page({
    title: "ADB Brain Open-Source Licenses and Notices",
    subtitle: "Third-party components and license information.",
    base: "../",
    draft: true,
    body: `<h2>Open-source components</h2>
<p>ADB Brain includes open-source components such as Angular, PrimeNG/PrimeIcons, Tauri, RxJS, Tailwind CSS, TipTap, chart.js, i18next, marked, DOMPurify, the Lato font, and Rust crates, each under its respective license.</p>
<p>Full third-party notices and SBOM/license information are published with release artifacts. If you need a copy for a specific version, contact <a href="mailto:${contact}">${contact}</a>.</p>
<p>This page is a draft; the release notices are authoritative for the shipped artifact.</p>`,
  }),
);

write(
  "accessibility/index.html",
  page({
    title: "ADB Brain Accessibility",
    subtitle: "Accessibility approach and contact.",
    base: "../",
    draft: true,
    body: `<h2>Accessibility</h2>
<p>ADB Brain aims to follow WCAG 2.1 AA principles where practical: keyboard access, readable contrast, scalable text, and clear focus states. The app runs in a desktop WebView, so behavior can vary by WebView2 version and assistive technology.</p>
<p>No formal accessibility audit or conformance certification is claimed. If you encounter a barrier, contact <a href="mailto:${contact}">${contact}</a> with the version, platform, and steps.</p>`,
  }),
);

write(
  "dpa/index.html",
  page({
    title: "ADB Brain Data Processing Addendum",
    subtitle: "DPA information for organizations.",
    base: "../",
    draft: true,
    body: `<h2>Data Processing Addendum</h2>
<p>A DPA is available on request for organizations that need one. Because ADB Brain is a client for a backend you or your organization operate, ${publisher} generally does not process the backend's end-user data. The backend operator is responsible for its own controller/processor role and subprocessors.</p>
<p>Contact <a href="mailto:${contact}">${contact}</a> to discuss the applicable roles and terms. This page is a draft and does not itself create a DPA.</p>`,
  }),
);

write(
  "enterprise/index.html",
  page({
    title: "ADB Brain Enterprise & Security Pack",
    subtitle: "Information for security and procurement reviews.",
    base: "../",
    draft: true,
    body: `<h2>Enterprise/security pack</h2>
<p>On request, we can provide a security questionnaire, a data-flow/architecture summary, the subprocessor/third-party list, release checksums/SBOM, and the current privacy/security documents.</p>
<p>Contact <a href="mailto:${contact}">${contact}</a> with the questionnaire or requirements. The pack is a draft and does not constitute a certification or warranty.</p>`,
  }),
);

write(
  "support/index.html",
  page({
    title: "ADB Brain Support & Contact",
    subtitle: "Support, privacy, legal, and security contacts.",
    base: "../",
    body: `<h2>Contact</h2>
<p>Email <a href="mailto:${contact}">${contact}</a> for support, privacy, legal, or security questions. Include the app version, platform, and steps to reproduce where relevant.</p>
<p>Support is provided on a best-effort basis. For data stored on a backend, contact that backend's operator.</p>`,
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
  <li><strong>2026-12-09</strong> — Privacy Policy effective.</li>
  <li><strong>2026-12-10</strong> — Public publisher identity set to ${publisher}; contact moved to <a href="mailto:${contact}">${contact}</a>; trust pages added as drafts.</li>
</ul>
<p>Draft pages are not binding until they receive an effective date. Contact <a href="mailto:${contact}">${contact}</a> for the current version.</p>`,
  }),
);

fs.writeFileSync(path.join(root, ".nojekyll"), "");

console.log("built public release + trust site at", root);
