# HeroUI Pro synchronization

Comparison on 2026-12-02 against the public Native documentation and the
authenticated HeroUI React documentation service:

- The Web package alias is `@heroui-pro/react@1.0.0`, matching the stable
  release advertised by the documentation site, rechecked on 2026-12-03.
- All 69 Web component pages and 488 registered demos exist locally. A fresh
  import into a temporary directory identified six page differences; these are
  local API-table additions and clarifications, including typed controls.
- The Native catalog contains all 71 components listed on the public site,
  including the 18 AI components. The existing 17 guides and component pages
  were refreshed from the public machine-readable export, and all 89 Native
  MDX pages compiled with the MDX compiler.
- The Native version's previews use the light and dark recordings linked by
  the upstream catalog. Native component code remains reference code for
  `heroui-native-pro`, rather than a web-executable demo.
- A HEAD availability check on 2026-12-03 returned HTTP 200 for all 142
  referenced Native Pro light and dark recordings. A Chromium probe decoded
  and started each recording; it did not play them to completion. Re-run the
  opt-in network check with
  `VITE_NATIVE_MEDIA_PROBE=1 pnpm exec nx run developers:test-browser --skip-nx-cache`.
  Set `VITE_MEDIA_OFFSET` and `VITE_MEDIA_LIMIT` to check a subset.

The initial source comparison covered 501 Web demo and supporting source files:
452 matched after normalization, and 49 retained differences. These include
control adapters, renamed helper props, type-only imports, equivalent default
props, and text expressed through `children`. This comparison does not prove
equivalent behavior for every control.

The 49 initial-source differences were reviewed by category on 2026-12-03.
Most are control plumbing, equivalent prop ordering or defaults, renamed helper
parameters, and extracted markup. The disabled Context Menu example had also
lost its explanatory label; it now shows the label when the menu is disabled
and removes it when the control enables the menu. This source review does not
replace interaction or visual testing.

Subsequent focused tests verified that the default and With Ripple examples
apply selected ripple props across their buttons, and that both outer sections
of the Developer Settings example receive the selected Item Card Group layout.
The generated source reflects those selections. These tests do not establish
visual parity.

The Kanban size comparison now starts with an unset control, reflecting the
three different example sizes. A Chromium test verifies that selecting `md`
applies it to all three boards, updates the source, and reset restores the
original comparison.
The Emoji Picker and Emoji Reaction Button size comparisons use the same
unset-control behavior; Chromium tests cover selection, generated source, and
reset. The other Pro size-comparison control definitions were reviewed for
the same default-selection mismatch.

A targeted comparison of the exported examples checked 215 literal controlled
props, including seven mixed-value cases, against the imported Pro snapshot.
The three reported differences are Resizable examples that omit the explicit
horizontal orientation: horizontal is the documented default, and the nested
example retains its inner vertical orientation. Nonliteral props and helper
components were outside this comparison.

The current shared control-registry and default checks pass (1,265 tests),
including Pro demo registration and documented prop/source checks. They do not
establish visual parity or exercise every interactive state.

An isolated Chromium component harness changed the default Chat Attachment
name, verified the rendered preview and generated code, and reset the value.
It did not test the styled documentation route or other Pro demos.

The developers test and typecheck targets passed (1,651 tests). The final
picker control and registry audit passed their focused tests. The production app
and its dependencies were rebuilt without the Nx cache on 2026-12-03. The
production preview returned HTTP 200 for Web Context Menu and Native Chat
Attachment pages. Browser interaction verification remains outstanding: the browser
access host was unavailable during this review.

A Chromium in-memory router test mounts the app at the document root and
checks the Chat Attachment page: editing the attachment name updates the
rendered preview and generated source. The earlier route-test stall was
resolved by mounting at the document root instead of nesting the app's HTML
document inside a div. This test does not cover an HTTP or server-rendered
visit to the route.
