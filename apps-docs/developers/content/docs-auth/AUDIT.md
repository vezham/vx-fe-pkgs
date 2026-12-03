# Better Auth UI synchronization

[Sync history](../../../../vx/TODO/ui-library-sync.md#better-auth-ui)

On 2026-12-03 the reference checkout matched the
[current Better Auth UI main revision](https://github.com/better-auth-ui/better-auth-ui/commit/1690f0d666b3702eaa180d63c0e937096e8d6b9a).
All 59 HeroUI pages in the [live documentation index](https://better-auth-ui.com/llms.txt)
matched both the upstream MDX page inventory and the local Web routes after
accounting for Vezham's sidebar groups. Vezham adds component and plugin indexes.
The package notices record the original adapted version and revision.

- The upstream component and plugin documentation names are represented in the
  Web collection: 31 component names and 23 plugin names. Local navigation
  groups those pages for Vezham Auth.
- A prose comparison of the upstream plugin topics identified missing
  explanations for Agent Auth approval enforcement, billing adapter action
  support, and SIWE wallet-manager behavior. These are now documented and
  checked against the local implementation; the comparison was not a complete
  semantic review of every paragraph.
- `node apps-docs/developers/scripts/audit-ui-doc-links.mjs` checked 910
  local UI documentation links across the React and Auth libraries, including
  126 cross-page and same-page heading anchors. It caught the account-deletion
  redirect path, two Native Radio anchors, and eleven same-page anchors. The
  heading scan handles standard MDX heading lines; external URLs, paths outside
  those collections, and same-page HTML links are not checked.
- Upstream's core and React test files are represented locally, except the
  declaration-extension test, which is covered by the shared declaration
  rewrite tests. A test-name comparison identified the upstream malformed
  error-body case, now covered locally; the other unmatched tests concern the
  differently configured typecheck output and Agent Auth peer dependency.
  Upstream marks that peer required while Vezham marks the engine package optional;
  the Agent Auth subpath's declarations still reference the engine package.
- `node apps-docs/developers/scripts/audit-auth-pure-behavior.mjs /path/to/better-auth-ui`
  compares redirect handling, callback result classification, password
  strength, form validation, table-state parsing, and backup-code text against
  upstream. On Node 24, 50,007 deterministic edge and generated cases matched;
  a deliberately changed redirect result caused the audit to fail. These samples
  do not cover server-backed authentication flows.
- All 306 upstream core and 224 upstream React TypeScript source paths exist
  in the corresponding local headless packages. The 170 distinct source
  basenames under upstream's HeroUI auth components are also represented in the
  reorganized Vezham Auth UI tree. These checks establish file coverage only;
  they do not establish identical exports or behavior.
- `node apps-docs/developers/scripts/audit-auth-source-exports.mjs /path/to/better-auth-ui`
  resolves relative wildcard barrels and found every named export from those
  306 core and 224 React paths locally. It does not compare type signatures,
  default exports, external wildcard exports, or runtime behavior.
- A styled HeroUI export review mapped 127 of 130 upstream runtime names to
  Vezham compound exports. The other three are internal recovery or verification
  storage keys; the recovery OTP key is consolidated locally. A separate
  basename-matched review found the upstream exported type names in 128 styled
  source files. Neither check proves equivalent behavior or type signatures.
- An index-barrel export comparison found the upstream error-body message helper
  missing from core. It is now shared by the API-key and passkey dialogs, as in
  upstream, with tests for server messages and fallback errors. The Auth core
  and Vezham React package suites passed 440 and 495 tests respectively, with
  both package typechecks passing.
- A function signature review also restored the upstream generic client type on
  passkey autofill options. The Auth React typecheck covers a client-specific
  mutation-variable regression case.
- NodeNext consumers exposed missing extensions in the built core and React
  declarations, plus a missing direct Query Core dependency in React. The
  builds now rewrite relative declaration imports using the upstream approach;
  the upstream resolution cases pass, and a NodeNext check finds no remaining
  Auth declaration-extension or missing Query Core errors. That check still
  reports external dependency type diagnostics, including missing optional
  environment types.
- The public `@vezham/react/auth` declarations use the same extension rewrite,
  and the compound provider retains its generic type without an undeclared
  `AuthClient`. Typecheck outputs for these packages are separate from `dist`,
  so typechecking does not overwrite the build's declarations. NodeNext still
  reports errors in the upstream HeroUI declarations and external types.
- `node apps-docs/developers/scripts/audit-auth-declarations.mjs` checks relative
  declaration imports in both headless packages and the public styled Auth
  tree. The latest built output has 1,236 checked imports and no missing
  extensions or declaration targets. This does not check external types.
- All 54 registered auth examples have preview controls for selected documented,
  editable props. The settings, organization, email, and plugin examples keep
  their local mock providers; controls are forwarded through those wrappers.
- The current shared control-registry and default checks pass (1,265 tests),
  including Auth demo registration and documented prop/source checks. This is
  not a substitute for testing each server-backed authentication flow.
- The ten locally refactored email templates were rendered alongside the
  reviewed upstream source with minimal, populated, zero-expiration,
  localized light/dark-logo, and custom color/class inputs. Text, links,
  structure, generated style blocks, and inline declarations matched in all
  50 cases after normalizing class order, style-block whitespace, and
  margin/padding shorthand in declaration order. This comparison found and
  restored a footer margin reset in five templates. It does not establish
  browser-wide CSS cascade or visual parity.
- All 55 checked repository source URLs resolve to paths in this workspace, and
  all 74 checked internal Auth Markdown links resolve to local content routes. Upstream
  attribution remains in the adapted example sources and license notices.
- Named `@vezham` imports in TypeScript and JavaScript snippets are checked
  against workspace exports with `node apps-docs/developers/scripts/audit-auth-doc-imports.mjs`.
  The same audit checks all 31 documented Auth props tables and 60 plugin
  type declarations against their exports for missing and unknown property
  names and requiredness. It also checks the displayed type text in the 30
  typed props tables against source declarations, resolving the email
  localization aliases, and the type text in all 60 plugin declarations.
  Deliberately incorrect table and plugin types were rejected. Prose
  descriptions are not compared by this check.
- The 30 component props tables that display type names were also compared
  with their current source declarations. Four email localization types use
  concrete aliases of the shared template's generic localization parameter.
  The provider table describes its props without listing individual types.
- Multi-file examples retain their filename tabs while the first file reflects
  control changes. A Chromium component fixture checks tab switching, compact
  height, active-file copy controls, and the updated first file. The email
  controls update the rendered email preview.
- All 108 supporting-file tabs in the Auth demos matched their executable
  module sources after ignoring whitespace. This comparison caught a stale
  `demoUser` export in 44 copies of the preview client across 27 pages.
- In an isolated Chromium component harness, the Sign In preview moved social
  options above the email field when selected and displayed the changed prop in
  generated code. This is not a server-backed sign-in or a styled route test.
- A Chromium in-memory router test also mounts the Sign In documentation page
  at the document root and verifies the social-position control against the
  rendered form and generated source. It does not exercise server authentication
  or an HTTP navigation.
- The developers test suite passed all 1,651 tests on 2026-12-03; the
  typecheck also passed after the auth controls were added. A registry test checks that newly registered auth examples also have
  controls; the control tests check documented props and generated code.
- A fresh Nx run of the Auth core and React suites passed 443 and 89 tests
  respectively, including the React package's Chromium tests. A repeat
  upstream export comparison covered 306 core and 224 React source paths;
  50,007 sampled pure-behavior cases matched.
- The production app and dependencies were rebuilt without the Nx cache on
  2026-12-03. The Quick Start and Agent Auth documentation routes returned
  HTTP 200 from the production preview. The Sign In control interaction was
  verified separately in Chromium using the in-memory docs router. The
  [shared browser verification log](../docs-react-v3/AUDIT.md) records
  progress across individual demos.

This is a comparison of documentation coverage and the reviewed upstream
revision, not proof that the mock preview reproduces every server integration.
