# UI library sync log

When syncing a library, compare upstream with its last verified entry below.
Add a dated entry at the top of that library’s section with the upstream
revision or published release, the scope checked, and the result. Record any
open items so the next sync can pick them up.

After updating UI content, run `node apps-docs/developers/scripts/audit-ui-doc-links.mjs`
from the workspace root to check local documentation routes and heading anchors.

## React Email

- **2026-12-04 · Editor sync** verified the live upstream `canary` and the local checkout at [`378f75ee`](https://github.com/resend/react-email/commit/378f75ee5014a0af88104f5800abc748d6b0dc7c). Synced Prism tokenization hooks and JavaScript fallback with the bundled grammars. Checked PHP mixed with HTML, Handlebars mixed with HTML, and an unknown language in one editor document. The other upstream addition was the Sendora delivery integration, outside the Components, Templates, and Editor catalog scope.

- **2026-12-04 · Docs catalogs** adapted from [checkout `378f75ee`](https://github.com/resend/react-email/commit/378f75ee5014a0af88104f5800abc748d6b0dc7c). The developers docs cover 19 primitives, 69 component recipes across 25 categories, 62 templates, and editor examples built on the Vezham composer. The site provides 57 additional Tailwind versions of the recipes. [Email docs](../../apps-docs/developers/content/docs-email/web) · [Demo source](../../apps-docs/developers/src/demos/react/email)

- **2026-12-04 · Initial baseline** from [React Email at `02cbb444`](https://github.com/resend/react-email/commit/02cbb444c3a8ba1d338ea20ad82fdfada0852b46). Compared the full component export list and renderer with the local checkout. `@vezham/email-react` includes the email primitives, both plain-text converters, and the headless editor extensions. The Vezham React v3 composer and preview workbench were exercised in Chromium. All ten Auth templates rendered through the package. [Package usage](../../packages/email/react/README.md)

Compatibility references cover [Outlook body padding](https://github.com/resend/react-email/issues/662), [button spacing](https://github.com/resend/react-email/issues/1512), [image preload links](https://github.com/resend/react-email/issues/3034), and [conditional Tailwind rules](https://github.com/resend/react-email/issues/3662).

## HeroUI

- **2026-12-04 · Verified** against [`v3` at `1779d146`](https://github.com/heroui-inc/heroui/commit/1779d14600e21bb7a2bcffe18f847fe00cd6f8b0). The Web docs still list **3.2.8**. Synced the Drawer, Modal, and Sheet form demos and their displayed code so the footer action submits the form. The source comparison returned to the previous baseline across 259 pages and 707 demos. All three affected preview controls passed in Chromium.
- **2026-12-03 · Verified** against [`v3` at `da6ff3be`](https://github.com/heroui-inc/heroui/commit/da6ff3be2c9086fc44aad5921daa304bc1b00ab3). The Web docs listed **3.2.8**. All 259 English Web and Native pages and 707 executable demos were accounted for. [Source comparison](../../apps-docs/developers/scripts/audit-heroui-docs.mjs)

## HeroUI Pro

- **2026-12-03 · Verified** against the [Web 1.0.0 release](https://heroui.pro/docs/react/releases#100) and the [Native catalog](https://heroui.pro/docs/native/components). All 69 Web and 71 Native components were accounted for, along with 488 Web demos. The ten missing Web guides were restored and all 17 guide routes passed production checks. [Import guide](../../apps-docs/developers/scripts/import-heroui-pro-docs.md)

## Better Auth UI

- **2026-12-03 · Verified** against [`main` at `1690f0d6`](https://github.com/better-auth-ui/better-auth-ui/commit/1690f0d666b3702eaa180d63c0e937096e8d6b9a). All 59 HeroUI pages in the upstream index had local Web routes. After correcting 44 stale code tabs, all 108 supporting-file tabs matched their runnable source. [API checks](../../apps-docs/developers/scripts/audit-auth-doc-imports.mjs) · [Behavior comparison](../../apps-docs/developers/scripts/audit-auth-pure-behavior.mjs)

## Browser verification

On 2026-12-03, all 1,259 non-isolated demos passed one control interaction across
the initial runs and focused retries. The default Chromium suite also checked
the isolated examples. Native coverage checked that the 76 HeroUI and 142 Pro
recordings could start playback. Auth previews used simulated accounts.

Run the regular suite with `pnpm nx run developers:test-browser`. For a sync,
use the existing probes from the workspace root:

```sh
VITE_CONTROLS_PROBE=1 VITE_CONTROLS_ALL=1 pnpm nx run developers:test-browser --skip-nx-cache
VITE_NATIVE_MEDIA_PROBE=1 VITE_NATIVE_MEDIA_LIBRARY=v3 pnpm nx run developers:test-browser --skip-nx-cache
VITE_NATIVE_MEDIA_PROBE=1 pnpm nx run developers:test-browser --skip-nx-cache
```
