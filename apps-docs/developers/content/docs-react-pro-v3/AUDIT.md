# HeroUI Pro synchronization

Comparison on 2026-12-02 against the public Native documentation and the
authenticated HeroUI React documentation service:

- The Web package alias is `@heroui-pro/react@1.0.0`, matching the stable
  release advertised by the documentation site.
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

The Web demo source comparison is still in progress. Interactive control
adaptations change example source, and the initial rendered examples must be
checked against the authenticated upstream examples before declaring parity.
Browser verification and the final workspace checks also remain outstanding.
