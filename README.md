# HU92PT — PS4 14.04 Research Host

**Research interface build 0.1.0 · 5 December 2026**

A branded, static, privacy-preserving firmware identification and compatibility page for PlayStation 4. It is **not a jailbreak host** and does not execute exploits or payloads.

## Why activation is locked

As of 5 December 2026, public references report:

- A private 14.04 proof/demo associated with SaudiDos.
- No publicly released, reproducible 14.04 kernel exploit chain.
- Public browser/kernel jailbreak support is still documented only up to 14.02.

A video demonstration, a firmware label, or a file named `hen1404.bin` is not enough to verify a working public chain. A production activation host needs an independently reproducible kernel chain, verified 14.04 offsets/patches, a compatible HEN payload, and an end-to-end test on real hardware.

## Safety and privacy

- No exploit code, kernel offsets, patchsets, HEN binaries, or payloads are included.
- No remote JavaScript, analytics, telemetry, webhooks, cookies, or network requests are used by the page.
- Firmware detection is performed locally from `navigator.userAgent`.
- The 14.04 activation control is deliberately disabled. Do not change the firmware string or reuse 14.00/14.02 payloads on 14.04.

## Publish with GitHub Pages

1. Create a new public repository named `HU92PT-PS4-14.04` in your GitHub account.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. After GitHub Pages finishes publishing, the project URL will be shown in the Pages settings.

The GitHub Actions workflow in `.github/workflows/pages.yml` can also publish the static site when Pages is configured to use GitHub Actions.

## Project structure

```text
.
├── index.html
├── assets/
│   ├── app.js
│   └── style.css
├── .github/workflows/pages.yml
├── SECURITY.md
├── SOURCES.md
└── README.md
```

## Release gate for a future 14.04 activation build

Do not enable an activation button until all of the following are available and independently verified:

1. Public source for the exact 14.04 kernel exploit stage, with a clear license and attribution.
2. Reproducible kernel read/write and privilege escalation on retail 14.04 hardware.
3. Firmware-specific patchset and offsets measured against a 14.04 kernel dump.
4. GoldHEN/PS4HEN payload with verified compatibility and checksums.
5. Repeated end-to-end tests: successful HEN startup, expected services, stable system UI, and documented failure recovery.
6. A full audit confirming the host performs no unexpected outbound requests.

**HU92PT is the project signature, not a claim of authorship over upstream exploit research.**
