# Maintain the CyMD manual

CyDoc **0.2.0** is pinned to main commit
`9837f815cdaa67e3206f68e15d04f4700f040dbf`. See [provenance](vendor/README.md).
Read upstream ai/README.md, UPDATE.md, INTEGRATION.md and AUTHORING.md before
updating this integration. The application instructions and requested scope apply.

## Generate and verify

Use Node.js 22+ and `npm ci` at the application root. Its lockfile also pins the
documentation dependency; a separate toolchain is unnecessary.

```sh
npm run docs:check
npm run build
npm run test:reader
npm run build:pages
```

These commands generate local output. `docs:check` uses CyDoc **check**, which
writes an export, then verifies routes, language coverage, compatibility addresses
and the complete offline ZIP. `test:reader` runs hidden Electron windows with a
disposable profile and network requests blocked; it does not control the desktop.

Keep authoring/build work in `.CyDocBuild/`: originals in `manual/en`, full French
translations in `manual/fr`, shared local assets in `assets`. Preserve page IDs,
explicit anchors, media IDs and aliases. Increase `revision` for meaning changes;
update French `sourceRevision` after translating. Both editions share parents and
previous/next destinations. `fixtures/addresses.json` records the old export's public
addresses, including generated code-line anchors.

## Content and navigation

The manual retains ten authored pages and the bilingual public protocol reference
extracted from `src/platform/embedded.ts`. No source listing or implementation
index is enabled. The extractor lacks revision tags: `integration-api` is the only
allowed untracked translation. Review its two comment blocks together.

The tree groups getting started, everyday use, help/reference and host integration.
The main previous/next path follows overview, tutorial, writing, files, media and
shortcuts without changing routes. Tutorials explain expected results and remedies;
troubleshooting starts from symptoms. Illustrated guides remain searchable as
`guide` content. Keep maintenance/AI instructions outside manual roots, working
records in ignored `internal/`, and assistant guidance in the separate generated
`Documentation/DocAI.md` sidecar.

Only **image** is enabled. Three static diagrams explain writing, archive contents
and save acknowledgement, using CyDoc's SVG renderer, localized text alternatives
and in-window enlargement. An interactive graph adds no useful task here. Keep
upstream reader/compiler bundles unmodified.

## Distribution

`Documentation/` contains only `Documentation.html`, `DocAI.md` and `DocData/`.
The build guards and replaces recognized generated directories, copies the entire
export to `public/Documentation`, compiles `public/help-links.cjs`, preserves the
old `/help/` redirect and creates `public/CyMD-help.zip`. Extract the ZIP fully and
open **Documentation.html** through `file://`. Never edit generated data or scripts.
CyMD/CyDoc license notices and editable examples are added under `DocData/`.

Electron uses `pathToFileURL` and bundled `createLink`; web/plugin help opens the
same reader in a dialog. Shared destinations are in `src/help/targets.json`.
`build`, `build:plugin` and desktop packages include the complete manual.
`build:pages` verifies its local copy and ZIP; its source archive uses committed
HEAD, so regenerate from intended committed sources before sharing a release.
No local build command publishes. `.CyDocBuild/` is never part of the reader.

`test:help` retains the broader application integration smoke test. Native packages
can additionally use `node scripts/verify-package.mjs <directory>`. Hidden Windows
reader checks do not establish macOS/Linux native packaging, physical touch or all
browsers' file-origin storage policies.
