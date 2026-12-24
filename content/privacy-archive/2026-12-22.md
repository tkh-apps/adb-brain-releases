# ADB Brain Privacy Policy

**Effective date:** 2026-12-22
**Version:** 1.2
**App:** ADB Brain (Microsoft Store display name: **ADB**)
**Publisher:** Autonomous Development Brain

## 1. About this policy

This policy explains how the ADB Brain application ("ADB Brain", "the app")
handles information. ADB Brain is published by Autonomous Development Brain ("we", "us", "the Publisher").

ADB Brain is a **client application**. It connects to a backend that you or your
organization operate. We do not operate a central ADB Brain service, and we do not
receive your account, conversation, document, or prompt data unless you connect to a
backend that we operate or you contact us directly. The backend you choose is controlled
by you or its operator, and that operator's privacy practices apply to data stored there.

ADB Brain is distributed for Windows through the Microsoft Store. The same policy applies
to the app on any other platform on which it becomes available (such as macOS,
iOS/iPadOS, Android, HarmonyOS, or the web/PWA build), because the client handles data
the same way everywhere: locally on your device, plus whatever it sends to the backend
you configure.

If you use the built-in **Try demo** entry, the app runs entirely on your device with
bundled sample data. It does not contact a backend and does not send your data to us.

## 2. Information the app processes

Depending on how you use ADB Brain, the app may process:

- **Account information:** user ID, username, role, and other profile fields returned by
  the backend. If you enter credentials, they are sent to the backend you configured;
  the app does not store your backend password. The app identifies you to the backend
  with your active user ID on requests and on its live connection to the backend.
- **Conversation content:** conversation titles, messages, prompts, AI responses,
  summaries, retrieval (RAG) status, and related metadata returned by the backend.
- **Notification data:** notification entries, read/dismiss state, and action data returned
  by the backend.
- **Conversation export files:** export files you choose to create are generated on your
  device as a download. They reach anyone else only if you share them yourself.
- **Attachment controls (not uploaded):** the conversation composer includes attachment
  controls. In the current build these are local-only placeholders: selected files are
  shown as chips and are **not uploaded or transmitted** anywhere.
- **Backend and network information:** the backend URL you enter, connection status,
  discovery results, local-network hostnames or IP addresses found through optional LAN
  discovery, and certificate/trust fingerprints used to remember a backend.
- **Local preferences and drafts:** your theme and language preferences, active user ID,
  composer drafts for conversations (up to the app's draft limit), and the demo-mode flag
  (kept for your session only). See the [cookies and local storage notice](../cookies/)
  for the exact list of keys.
- **Diagnostic logs:** local application logs used for troubleshooting. These remain on
  your device unless you choose to share them.

Features that the backend you connect to offers beyond the plain client — for example
document ingestion for retrieval, summaries, or agent/task processing — are operated by
that backend. The current app interface does not expose document-upload or agent-task
controls; if those features exist, they are used through the backend operator's own
interface or API.

We do **not** include third-party analytics or advertising SDKs in the app. We do not
sell personal information.

## 3. Where information goes

- **Your backend:** account, conversation, message, prompt, notification, and related
  data are sent to the backend URL you configure. The backend operator decides how that
  data is stored, retained, and shared (including whether it uses third-party AI
  providers or processes documents and agent tasks). Review that operator's privacy policy.
- **Your device:** local preferences, active user ID, composer drafts, backend/trust
  records, demo flag, and diagnostic logs are stored locally by the app. You can clear
  them by clearing the app's data or uninstalling the app.
- **Third-party content delivery:** in versions distributed to date, the app loads the
  Lato font from `fonts.cdnfonts.com`, preconnects to `primefaces.org`, and some
  built-in demonstration screens load images from `primefaces.org`. One demonstration
  screen also contains an example upload control that targets a third-party demo
  endpoint; whether it can send anything depends on the platform's security policy (it is
  restricted on the Windows desktop build). These requests can disclose your IP address
  and browser/WebView user agent to those services.
- **How this disclosure stays accurate:** the
  [subprocessors page](../subprocessors/) is the authoritative, current list of the
  third-party services the app contacts by itself, and the
  [policy changelog](../changelog/) records every change to it. Adding a new third-party
  dependency — a CDN, font, API, search, analytics, or similar service — requires review
  and approval before it ships, so this policy and the subprocessors page are updated in
  the same release. If a future version needs an additional third-party service for full
  functionality, it will be disclosed here before that version is relied upon — never
  added silently.
- **Stores and platform vendors:** the Microsoft Store, the WebView2 runtime, and — on
  other platforms — Apple, Google, Huawei, and the relevant web runtime may collect
  diagnostic or telemetry data under their own privacy statements. Microsoft's handling
  of that data is governed by Microsoft's policy, not this one.
- **This trust website:** the public trust/privacy pages you are reading are a static
  site hosted on GitHub Pages. It contains no trackers, analytics, or forms; it receives
  only the ordinary request data any web host receives when you load a page.

## 4. Purposes

We and the backend operator process information to:

- authenticate and identify users;
- provide conversations, messaging, summaries, retrieval status, notifications, and any
  further features the backend you choose offers (such as document retrieval or agent
  tasks);
- remember your preferences, drafts, and backend connection;
- diagnose and fix problems; and
- protect the security and integrity of the app and backend.

## 5. Sharing

We do not sell personal information. Information is shared only:

- with the backend you configure (and its operators or subprocessors, under their
  policies);
- with the third-party content-delivery services described above, as part of loading the
  app's font, images, and related assets; and
- with the stores and platform vendors described above (Microsoft, and Apple, Google,
  Huawei, or web hosting where applicable), under their policies.

We may disclose information if required by law or to protect legal rights, safety, or
security.

## 6. Retention

- **Local data** remains on your device until you clear the app's data, clear the
  relevant storage, or uninstall the app. Composer drafts and preferences can be cleared
  in the app or through your device settings.
- **Backend data** is retained according to the backend operator's policy. Contact that
  operator to request access, correction, or deletion.

## 7. Security

Use an HTTPS/WSS backend whenever possible. On first contact with a backend, the app
shows its certificate fingerprint and — once you confirm it — remembers it (trust on
first use). If the fingerprint of a remembered backend later changes, the app warns you
instead of silently reconnecting. No method of transmission or storage is completely
secure; protect your device and backend credentials. The security of the backend itself,
including its storage and any AI providers it uses, is the backend operator's
responsibility — see the [security overview](../security/).

## 8. Children

ADB Brain is not directed to children under 13 (or the minimum age required in your
jurisdiction). We do not knowingly collect personal information from children. If you
believe a child has provided information, contact the backend operator or us.

## 9. Your choices

- Use **Try demo** to explore the app without a backend.
- Choose, change, or remove the backend URL in the app.
- Leave the optional LAN discovery feature unused if you prefer not to use local-network
  discovery.
- Clear local app data or uninstall the app to remove locally stored preferences,
  drafts, and connection records.
- Contact the backend operator for data stored on that backend.
- Contact us for privacy questions about the app itself.

## 10. International use

The app can connect to backends anywhere. The location where data is processed depends on
the backend you choose and its operator's infrastructure.

## 11. Changes

We may update this policy when the app or its data practices change. The version and
effective date at the top will be updated, and material changes are recorded in the
[policy changelog](../changelog/). Continued use of the app after a change means you
accept the updated policy. Prior versions are retained in the
[policy archive](archive/).

## 12. Contact

Privacy questions about the ADB Brain app:

**Autonomous Development Brain**
Email: **tkhadb@gmail.com**

For legal service or regulatory requests, use the contact email above; additional identifying
details are available where required by law.

For data stored on a backend, contact that backend's operator.

## 13. Store and platform privacy statements

Microsoft's own privacy statement applies to Microsoft Store services and the WebView2
runtime: <https://privacy.microsoft.com/privacystatement>

If the app is distributed through other stores or platforms (such as Apple App Store,
Google Play, Huawei AppGallery, or a web host), those providers' privacy statements
apply to their own services in the same way.
