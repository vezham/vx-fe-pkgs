# HeroUI source audit

[Sync history](../../../../vx/TODO/ui-library-sync.md#heroui)

Verified on 2026-12-03 against [HeroUI’s live React docs](https://heroui.com/en/docs/react/getting-started/quick-start)
and [Native docs](https://heroui.com/en/docs/native/components/button). The React site lists
v3.2.8. All 73 Web and 39 Native component routes linked from their respective
Button pages have local MDX pages.

The source comparison uses commit `9adb9c89305ed814ff160a7368b7e8575a50f790`.
The [two commits through the current v3 head](https://github.com/heroui-inc/heroui/compare/9adb9c89305ed814ff160a7368b7e8575a50f790...da6ff3be2c9086fc44aad5921daa304bc1b00ab3)
change dependency declarations and the lockfile. The documentation and demo
sources are identical at both revisions.

Run the repeatable content audit from the workspace root:

```sh
node apps-docs/developers/scripts/audit-heroui-docs.mjs /path/to/heroui/apps/docs
```

The audit checks page and navigation-file coverage, prose, headings, frontmatter,
preview attributes, gallery groups and media URLs, registered demos, displayed
source versus executable source, the supported MDX component names, and the
original licenses. Controlled previews use the live source module; the audit
checks that it points to the registered demo. It also normalizes the control
parameter and spread before comparing demo source. It accepts the documented
route rewrites and the conversion of upstream status icons to status metadata.

## Coverage

| Area                                       |                    Count |
| ------------------------------------------ | -----------------------: |
| English pages                              | 259 (181 Web, 78 Native) |
| Navigation metadata files                  |                        9 |
| Preview instances                          |                      820 |
| Registered executable demos                |                      707 |
| Pages with resource links                  |                      119 |
| Pages with New, Updated, or Preview status |                       28 |
| Custom MDX component names                 |                       23 |
| Gallery tiles                              |  112 (73 Web, 39 Native) |

The current audit reports one heading difference and 65 demo-source differences
after normalizing control injection. The heading difference includes the local
`Typography.Prose` API table. Demo differences include four date examples
adapted for the granularity control. An earlier initial-source comparison covered all 707 registered
examples: 670 matched after normalizing source and controls, and 37 retained
differences. Those include renamed render callback props, text expressed through
`children`, message-slot text adapters, and release examples. These source
checks do not prove equivalent behavior for every control. No missing pages,
prose, resource metadata, registered demos, or licenses were reported. The audit
does not establish visual or behavioral parity. The developers test and
typecheck targets passed (1,651 tests), and the latest error-message demo
adjustment passed its focused behavior tests. The production app and its
dependencies were rebuilt without the Nx cache on 2026-12-03. The production
preview returned HTTP 200 for the Web Button page. The Chromium checks below
cover preview interactions, generated code, and selected documentation routes.

The initial-source comparison was repeated on 2026-12-03: all 707 registered
examples were present, with the same 37 differences. Review of those differences
found control adapters, equivalent default props and text slots, renamed render
parameters, and local image/link substitutions. The broader audit's additional
source differences include examples whose upstream props are supplied by their
control defaults. These comparisons do not exercise the controls or prove visual
parity.

A further comparison checked 69 literal, single-valued upstream props on
components receiving local control spreads. One differed textually: the Surface
example omits an explicit `variant="default"`, matching the component's own
default. This check excludes mixed-value examples and nonliteral props.

## Corrected integration omissions

- Preview `minHeight`, alignment, solid backgrounds, and containment styles now
  survive import and reach the live preview. Placeholder `href="#"` links no
  longer move the documentation page.
- Color examples render separate light/dark collections, hover and soft tokens,
  form-field states, tooltips, and copyable computed colors.
- Related-component cards use the upstream relationship registry and local,
  locale-aware routes. Related showcases use the upstream registry and link to
  the original site instead of displaying a generic gallery link.
- Component catalogs and related components use the upstream light/dark preview
  images with labels instead of description-only cards. Catalogs retain the
  explicit source ordering, responsive media/label placement, and status chips.
  Native catalogs use theme-aware videos, including the SkeletonGroup override.
- Documentation images retain their destination links, wrappers, aspect ratios,
  and theme-specific sources. Videos retain posters, sizing, and playback props.
- Component pages, release videos, and Native gallery previews share a 16:9
  player with custom play/pause, mute, and restart controls. Nearby videos load
  their first frame; desktop autoplay follows viewport visibility, while mobile
  and reduced-motion viewers can start playback manually.
- New, Updated, and Preview metadata survives schema validation and appears in
  page titles and component catalogs. Preview is no longer requested as a CDN icon.
- Release pull-request metadata and introduction social-image metadata are
  preserved. Release attribution links to the matching pull request.
- Native videos and release notes offer the source site's actual app deep links
  and store destinations.
- Sidebar icons use bundled Vezham equivalents instead of requesting unsupported
  upstream names from the generic icon CDN.
- The referenced Apache-2.0 license files are restored alongside the copied
  documentation and demo sources.

The earlier resource-chip, line-number, spacing, and expand/collapse fixes remain
part of the shared documentation presentation.

Subsequent control reviews corrected partial updates in the Avatar, Badge,
Button Group, Keyboard, Separator, Typography, Color Picker, and Simple Toast
examples. Their focused regression tests check the affected instances and
generated source; mixed comparison values remain unchanged until selected.
The shared control-default audit also passed after these changes. These checks
do not replace visual browser verification.

The current control-registry and default checks pass together (1,265 tests).
They check registration, documented prop names and options, and generated
source syntax across the React demo collections; they do not test every
interaction or establish visual parity.

The source audit also checks that each documented control has at least one
tested value that changes the generated example code, including dependent
color-channel options for each color space. The 1,265 tests passed; this
assertion does not verify the effect on every rendered component.

A source-level regression test checks mapped and repeated literal comparisons
that pass varying values before the demo's control props, and rejects a selected
single default or initial value for that control. It covers the registered
HeroUI, Pro, Auth, and Vezham React demos; comparisons expressed through other
patterns need separate review.

An isolated Chromium harness also exercised the shared control panel: entering
an unset numeric value, toggling a boolean, and resetting updated both preview
props and generated source. This did not render the styled documentation page
or test every demo.

The repeatable `pnpm exec nx run developers:test-browser` Chromium component
suite loads the actual Button, Meter comparison, Pro Chat Attachment, Pro Data
Grid, and Auth Sign In previews. It checks control changes against the rendered
examples and generated source, including resetting mixed meter values and the
attachment. The harness loads the app's styles and checks selected-control
contrast and highlighted-code theme colors in light and dark themes. At a
375-pixel viewport, it also checks the Button, Pro attachment, and Auth Sign In
panels and code views for usability and page overflow. It does not exercise
full documentation routes or every screen size.

The Chromium suite also mounts the actual Button documentation route with the
MDX pipeline and an in-memory router. It verifies that disabling the example
button updates both the rendered button and its source. This is not an HTTP
or server-rendering test.

The Chromium suite also changes the Color Slider's color space and confirms
that its dependent channel, rendered slider, and generated code update together.

The same suite smoke-tests one non-isolated preview per HeroUI, Pro, and Auth
demo group. At this revision all 157 representatives loaded and their control
panels opened; this check does not exercise every example or each control value.
Set `VITE_PREVIEW_SMOKE_ALL=1` and optional `VITE_PREVIEW_SMOKE_OFFSET` and
`VITE_PREVIEW_SMOKE_LIMIT` to run individual examples in batches. All 1,259
non-isolated HeroUI, Pro, Auth, and Vezham React examples passed this
load-and-open check. Isolated-frame examples and individual control values are
outside its scope.

An opt-in Chromium probe exercised one control in each of 163 representative
HeroUI, Pro, Auth, and Vezham React demo groups. It checked that the code view
changed and no preview error appeared; it does not prove each control's visual
effect. Run it with
`VITE_CONTROLS_PROBE=1 pnpm exec nx run developers:test-browser --skip-nx-cache`;
`VITE_CONTROLS_OFFSET` and `VITE_CONTROLS_LIMIT` select a batch. Set
`VITE_CONTROLS_ALL=1` to check individual non-isolated demos instead of one
per group. On 2026-12-03 all 1,259 non-isolated demos passed this individual
check across the initial batches and focused reruns. The final 959-demo batch
passed 956 cases on the first run. The virtualized Data Grid, Live Tracking
map, and default Chat Conversation passed their focused reruns. Chromium uses
React Aria's virtualization test flag so real layout measurements limit the
number of mounted rows. The Live Tracking map now suspends updates while
hidden. Four date examples found in an earlier batch now support switching
from day to hour granularity. The three isolated examples have separate
Chromium coverage in `tests-browser/isolated.test.tsx`.

After the sync, the developers typecheck, 1,655 unit tests, and 184 default
Chromium tests passed. This includes the isolated frames, route tests, and
regressions for the four date examples.

## Remaining differences from the upstream site

- Chinese routes intentionally reuse English content and demos, as requested.
- The app retains the Vezham notebook shell, search, account controls, page
  actions, and Pro-style Preview/Code switcher. HeroUI marketing navigation,
  newsletter subscriptions, and hosted showcase applications are not imported.
- Native previews use videos and links to the hosted HeroUI Native app. The
  upstream QR-code popovers are not reproduced locally.
- The Native ScrollShadow page and gallery use the available dark recording
  `scoll-shadow-docs-dark.mp4`; the upstream page includes an extra `.mp4` and
  its correctly spelled alternative returns 403.
- A HEAD availability check on 2026-12-03 found 75 of the 76 referenced Native
  recordings available; the remaining upstream ScrollShadow URL was replaced
  with the available MP4 above. A Chromium probe decoded and started all 76
  current recordings across an initial run and retries; 29 initially failed to
  load but passed on retry. The probe did not play the recordings to completion.
  Re-run it with
  `VITE_NATIVE_MEDIA_PROBE=1 VITE_NATIVE_MEDIA_LIBRARY=v3 pnpm exec nx run developers:test-browser --skip-nx-cache`.
- Release attribution links to the source pull request. The upstream live
  GitHub contributor-avatar fetch is not reproduced locally.
- Long inline `CollapsibleCode` examples use the local expandable details
  presentation. Color copying retains the browser's valid computed CSS color
  representation rather than converting every value to OKLCH.
- Status chips appear in titles and catalogs; the notebook sidebar retains its
  existing navigation presentation.

These differences should remain explicit when assessing parity. The audit script
checks the imported documentation contract, not all marketing-site features or
every upstream screenshot.

## Earlier verification

- The earlier source audit passed against revision
  `b2c65a5b5236550526f23d475b1ad0c6e5eab1a2`; the current findings are listed
  above.
- Nx lint, type checking, and production build passed; all 22 unit tests passed.
- Chromium coverage includes decoded video frames, advancing playback time,
  play/pause, mute, restart, viewport pausing, theme changes, and mobile playback,
  alongside gallery image loading, theme variants, source ordering,
  desktop/mobile placement, locale links, Native video URLs, local demos,
  numbered source, Preview/Code navigation, code scrolling,
  and stable Show more/Show less controls. All nine Chromium scenarios passed.
- Production browser checks at desktop and mobile widths passed for color
  copying, light/dark tokens, related content, release attribution, linked images,
  social metadata, and Native video/app links, with no page runtime errors.
