# ADB Brain Releases & Trust

Public release, press, and legal/trust repository for the ADB Brain desktop application.

- Trust center: <https://tkh-apps.github.io/adb-brain-releases/>
- Privacy Policy: <https://tkh-apps.github.io/adb-brain-releases/privacy/>
- Releases: <https://github.com/tkh-apps/adb-brain-releases/releases>
- Publisher: Autonomous Development Brain
- Contact: <tkhadb@gmail.com>

This repository contains **no application source, credentials, or internal docs**. Packages are
published as GitHub Release assets. All legal/trust pages are live with version numbers and
effective dates (Privacy Policy v1.2; the remaining documents v1.0, effective 2026-12-24).
Documentation and legal corrections may be submitted as pull requests.

## Develop locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev     # http://127.0.0.1:8080, rebuilds and reloads on changes
npm run build   # regenerate the static HTML at the repository root
npm run check   # check internal links
```

- The privacy policy source is `content/privacy.md`.
- The other page copy and the shared layout live in `scripts/build.mjs`.
- Generated HTML/CSS at the repository root is what GitHub Pages serves. Commit it after `npm run build`.
- `scripts/dev.mjs` watches `content/` and the build script; it injects a tiny live-reload client.
- No framework, no client-side app code, and no external trackers or fonts on these pages.

## Publishing

1. Edit the Markdown/copy.
2. Run `npm run build` and `npm run check`.
3. Review the generated pages in `npm run dev`.
4. Commit the source and generated HTML; GitHub Pages serves the root.

The application source and development workflow live in a private repository.
