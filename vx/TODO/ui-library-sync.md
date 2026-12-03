# UI library sync log

When syncing a library, compare upstream with its last verified entry below.
Add a dated entry at the top of that library’s section with the upstream
revision or published release, the scope checked, and the result. Record any
open items so the next sync can pick them up.

## HeroUI

- **2026-12-03 · Verified** against [`v3` at `da6ff3be`](https://github.com/heroui-inc/heroui/commit/da6ff3be2c9086fc44aad5921daa304bc1b00ab3). The Web docs listed **3.2.8**. All 259 English Web and Native pages and 707 executable demos were accounted for. [Audit and repeatable checks](../../apps-docs/developers/content/docs-react-v3/AUDIT.md)

## HeroUI Pro

- **2026-12-03 · Verified** against the [Web 1.0.0 release](https://heroui.pro/docs/react/releases#100) and the [Native catalog](https://heroui.pro/docs/native/components). All 69 Web and 71 Native components were accounted for, along with 488 Web demos. The ten missing Web guides were restored and all 17 guide routes passed production checks. [Audit and scope](../../apps-docs/developers/content/docs-react-pro-v3/AUDIT.md)

## Better Auth UI

- **2026-12-03 · Verified** against [`main` at `1690f0d6`](https://github.com/better-auth-ui/better-auth-ui/commit/1690f0d666b3702eaa180d63c0e937096e8d6b9a). All 59 HeroUI pages in the upstream index had local Web routes. After correcting 44 stale code tabs, all 108 supporting-file tabs matched their runnable source. [Audit and behavior checks](../../apps-docs/developers/content/docs-auth/AUDIT.md)
