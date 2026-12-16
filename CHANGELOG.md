<!-- markdownlint-disable MD024 MD025 -->
<!-- markdown-link-check-disable -->
# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [7.9.1](https://github.com/scolladon/sfdx-git-delta/compare/v7.9.0...v7.9.1) (2026-12-16)


### Bug Fixes

* package a profile when only its login flows change ([#1607](https://github.com/scolladon/sfdx-git-delta/issues/1607)) ([9dab667](https://github.com/scolladon/sfdx-git-delta/commit/9dab667643928e48096ed63cf252bb611846d9ed))

## [7.9.0](https://github.com/scolladon/sfdx-git-delta/compare/v7.8.0...v7.9.0) (2026-12-15)


### Features

* recognise moves across package directories ([96052b8](https://github.com/scolladon/sfdx-git-delta/commit/96052b87e7f29ccae6ff6c35eadcce1b77de9d41))
* suppress a component moved unchanged out of a directory only the destructive ignore covers ([96052b8](https://github.com/scolladon/sfdx-git-delta/commit/96052b87e7f29ccae6ff6c35eadcce1b77de9d41))


### Bug Fixes

* apply each call's own ignore, include and registry files when sgd() runs twice in one process ([72c2eed](https://github.com/scolladon/sfdx-git-delta/commit/72c2eed0d14a0fc069eff012bf415825a29ffd9e))
* compare all the labels files as one union when a labels file is added or deleted ([96052b8](https://github.com/scolladon/sfdx-git-delta/commit/96052b87e7f29ccae6ff6c35eadcce1b77de9d41))
* compare custom labels files in metadata API and source format together ([72c2eed](https://github.com/scolladon/sfdx-git-delta/commit/72c2eed0d14a0fc069eff012bf415825a29ffd9e))
* copy a file the include file names by its file name even when the ignore file covers it ([96052b8](https://github.com/scolladon/sfdx-git-delta/commit/96052b87e7f29ccae6ff6c35eadcce1b77de9d41))
* decide the change kind of the changes manifest per component ([#1593](https://github.com/scolladon/sfdx-git-delta/issues/1593)) ([a6266c0](https://github.com/scolladon/sfdx-git-delta/commit/a6266c0f20c5732ad759b34abffd4bc1f97a9b25))
* keep label deletions next to an edited labels file the destructive ignore file covers ([72c2eed](https://github.com/scolladon/sfdx-git-delta/commit/72c2eed0d14a0fc069eff012bf415825a29ffd9e))
* let every manifest write settle and report each one that fails ([9c8566b](https://github.com/scolladon/sfdx-git-delta/commit/9c8566bf3ec51e1b263c07d79888d5fe71f83228))
* let the diff's kind win over an include-destructive instruction ([96052b8](https://github.com/scolladon/sfdx-git-delta/commit/96052b87e7f29ccae6ff6c35eadcce1b77de9d41))
* report a component moved with an edit out of an ignored directory as modified ([96052b8](https://github.com/scolladon/sfdx-git-delta/commit/96052b87e7f29ccae6ff6c35eadcce1b77de9d41))
* report a failure when the delta command rejects with a non-error ([9c8566b](https://github.com/scolladon/sfdx-git-delta/commit/9c8566bf3ec51e1b263c07d79888d5fe71f83228))
* retire the labels of a deleted labels file even when an ignored labels file is added ([96052b8](https://github.com/scolladon/sfdx-git-delta/commit/96052b87e7f29ccae6ff6c35eadcce1b77de9d41))
* warn when a malformed labels file under the ignore file stops the labels comparison ([72c2eed](https://github.com/scolladon/sfdx-git-delta/commit/72c2eed0d14a0fc069eff012bf415825a29ffd9e))


### Performance Improvements

* answer the decomposed permission set holder check without listing it ([9c8566b](https://github.com/scolladon/sfdx-git-delta/commit/9c8566bf3ec51e1b263c07d79888d5fe71f83228))
* load only the metadata registry of the Salesforce library at start-up ([72c2eed](https://github.com/scolladon/sfdx-git-delta/commit/72c2eed0d14a0fc069eff012bf415825a29ffd9e))

## [7.8.0](https://github.com/scolladon/sfdx-git-delta/compare/v7.7.2...v7.8.0) (2026-11-27)


### Features

* **metadata:** support ComputeApp ([befd094](https://github.com/scolladon/sfdx-git-delta/commit/befd094fa23486d24f83b589d65822bd108b87ff))

## [7.7.2](https://github.com/scolladon/sfdx-git-delta/compare/v7.7.1...v7.7.2) (2026-11-20)


### Bug Fixes

* copy an extensionless static resource content file when only its meta file changes ([c947c0c](https://github.com/scolladon/sfdx-git-delta/commit/c947c0c00acf999e3e340547839f033b09d534d2))
* copy only the changed component's own files for in-folder types under --generate-delta ([c947c0c](https://github.com/scolladon/sfdx-git-delta/commit/c947c0c00acf999e3e340547839f033b09d534d2))
* report output write failures as warnings instead of crashing ([#1564](https://github.com/scolladon/sfdx-git-delta/issues/1564)) ([78d5d9f](https://github.com/scolladon/sfdx-git-delta/commit/78d5d9f938f06f23d0eea80340d330f3bc79c98a))
* resolve lfs pointers in permission set directory copies above 25 files ([#1563](https://github.com/scolladon/sfdx-git-delta/issues/1563)) ([01ff3a8](https://github.com/scolladon/sfdx-git-delta/commit/01ff3a86bcc03b585079b62dd2e90d4b0b774bb7))
* **tooling:** keep adapter, decomposition and comments when syncing the internal registry ([#1565](https://github.com/scolladon/sfdx-git-delta/issues/1565)) ([594e09f](https://github.com/scolladon/sfdx-git-delta/commit/594e09f773140edd835fe6f07d2ca6235ec6feda))


### Performance Improvements

* index grep candidates and diff each object translation parent once ([#1559](https://github.com/scolladon/sfdx-git-delta/issues/1559)) ([23b3ac0](https://github.com/scolladon/sfdx-git-delta/commit/23b3ac0df9d343091717b3bbc018050b67b661ce))
* list each in-folder directory once per run under --generate-delta ([c947c0c](https://github.com/scolladon/sfdx-git-delta/commit/c947c0c00acf999e3e340547839f033b09d534d2))
* memoize the boundary resolver's type-directory scan and reuse from-side parsed children in in-file diffs ([#1568](https://github.com/scolladon/sfdx-git-delta/issues/1568)) ([276b9d7](https://github.com/scolladon/sfdx-git-delta/commit/276b9d7b15922dafce02ff7ce1d6f488e452fcdf))

## [7.7.1](https://github.com/scolladon/sfdx-git-delta/compare/v7.7.0...v7.7.1) (2026-11-10)


### Bug Fixes

* sort CustomObject alphabetically in generated manifests ([36ee48c](https://github.com/scolladon/sfdx-git-delta/commit/36ee48c41dad89c58207401dbf9d1a55de38f857))

## [7.7.0](https://github.com/scolladon/sfdx-git-delta/compare/v7.6.0...v7.7.0) (2026-11-04)


### Features

* copy lwc, aura and genAiFunctions type-directory companions with --generate-delta ([#1521](https://github.com/scolladon/sfdx-git-delta/issues/1521)) ([c2d01e2](https://github.com/scolladon/sfdx-git-delta/commit/c2d01e2ba8ab0c530b0f1f6fe23c6eb6f7ba8525))
* **metadata:** refresh SDR registry to 13.8.3 ([dc38869](https://github.com/scolladon/sfdx-git-delta/commit/dc3886968428958e0f3dfba1ddb4c7769806d52c))


### Bug Fixes

* include changes to files inside a UIBundle in the delta ([#1527](https://github.com/scolladon/sfdx-git-delta/issues/1527)) ([ca52076](https://github.com/scolladon/sfdx-git-delta/commit/ca52076b318744d034e405a25618a75783585dd0))
* keep an object translation packaged when one of its field translations is deleted ([126eb6e](https://github.com/scolladon/sfdx-git-delta/commit/126eb6e4a8f5edad3377201415598c35d8427b1b))
* keep the packaged flow translations when the locale file also changes in the delta ([3d4a44d](https://github.com/scolladon/sfdx-git-delta/commit/3d4a44dd2889e78e38159e38e3a08cd2c70fecc4))
* never merge a file left by a previous run into the flow translation delta ([3d4a44d](https://github.com/scolladon/sfdx-git-delta/commit/3d4a44dd2889e78e38159e38e3a08cd2c70fecc4))

## [7.6.0](https://github.com/scolladon/sfdx-git-delta/compare/v7.5.0...v7.6.0) (2026-10-22)


### Features

* **metadata:** support 2 new metadata types ([2632d43](https://github.com/scolladon/sfdx-git-delta/commit/2632d433f4a8605bee3db6724e511641cb801530))


### Bug Fixes

* read deep delta chains and alternate object stores with tsgit 6 ([22755c5](https://github.com/scolladon/sfdx-git-delta/commit/22755c54dd7baba8bca1ed5253b64aacb5aaf25b))
* report why sfdx-project.json at --to is unusable instead of looking the api version up ([#1508](https://github.com/scolladon/sfdx-git-delta/issues/1508)) ([e2a0917](https://github.com/scolladon/sfdx-git-delta/commit/e2a0917d5f51601aebe1d78e3f7436f6c1fab250))

## [7.5.0](https://github.com/scolladon/sfdx-git-delta/compare/v7.4.6...v7.5.0) (2026-10-11)


### Features

* suppress pure moves from the manifests and the delta copy ([0fc81f0](https://github.com/scolladon/sfdx-git-delta/commit/0fc81f0f5a092187884393555945c7edb4d6da77))


### Bug Fixes

* anchor component copies and list each type directory once under generate-delta ([feeb283](https://github.com/scolladon/sfdx-git-delta/commit/feeb28325fc0e362c9d41b716f970320ada19550))
* copy only files whose path starts with the component path ([feeb283](https://github.com/scolladon/sfdx-git-delta/commit/feeb28325fc0e362c9d41b716f970320ada19550))
* list each resource component once under generate-delta ([e606fd1](https://github.com/scolladon/sfdx-git-delta/commit/e606fd1bc7729d05c77acf0b9d3fe7eb24c66f26))


### Performance Improvements

* list each component parent directory once per revision ([feeb283](https://github.com/scolladon/sfdx-git-delta/commit/feeb28325fc0e362c9d41b716f970320ada19550))

## [7.4.6](https://github.com/scolladon/sfdx-git-delta/compare/v7.4.5...v7.4.6) (2026-10-07)


### Bug Fixes

* **changes-manifest:** keep a rename only when both sides were emitted ([eed7a90](https://github.com/scolladon/sfdx-git-delta/commit/eed7a90fa61075b8c180062d52454eb0044cb93a))
* **esr:** include decomposed schema yaml changes in the delta ([#1481](https://github.com/scolladon/sfdx-git-delta/issues/1481)) ([ca8111d](https://github.com/scolladon/sfdx-git-delta/commit/ca8111d0c91d2013d3787dac8680531e6a0c854b))

## [7.4.5](https://github.com/scolladon/sfdx-git-delta/compare/v7.4.4...v7.4.5) (2026-09-30)


### Bug Fixes

* **include:** compare included files against the empty tree ([#1473](https://github.com/scolladon/sfdx-git-delta/issues/1473)) ([bceb7ba](https://github.com/scolladon/sfdx-git-delta/commit/bceb7ba7d4c5418e14928fd27c4c88d08c2f1823))

## [7.4.4](https://github.com/scolladon/sfdx-git-delta/compare/v7.4.3...v7.4.4) (2026-09-30)


### Bug Fixes

* **ignore:** apply the destructive ignore file to in-file deletions ([29e9037](https://github.com/scolladon/sfdx-git-delta/commit/29e9037ad8aecc3715d4373ba1b83814251bac79))

## [7.4.3](https://github.com/scolladon/sfdx-git-delta/compare/v7.4.2...v7.4.3) (2026-09-18)


### Bug Fixes

* **manifest:** apply the ignore files to renamed components ([#1451](https://github.com/scolladon/sfdx-git-delta/issues/1451)) ([a182b21](https://github.com/scolladon/sfdx-git-delta/commit/a182b214001e490aadf56273af960e9c7c5c073d)), closes [#1447](https://github.com/scolladon/sfdx-git-delta/issues/1447)

## [7.4.2](https://github.com/scolladon/sfdx-git-delta/compare/v7.4.1...v7.4.2) (2026-09-17)


### Bug Fixes

* **manifest:** keep a report or dashboard moved between folders out of destructive changes ([#1448](https://github.com/scolladon/sfdx-git-delta/issues/1448)) ([50ad641](https://github.com/scolladon/sfdx-git-delta/commit/50ad641173e679b7acde15af93c7abd8762aed5e)), closes [#1445](https://github.com/scolladon/sfdx-git-delta/issues/1445)

## [7.4.1](https://github.com/scolladon/sfdx-git-delta/compare/v7.4.0...v7.4.1) (2026-09-14)


### Bug Fixes

* build tree indexes in every mode so manifests do not depend on --generate-delta ([#1426](https://github.com/scolladon/sfdx-git-delta/issues/1426)) ([fa374df](https://github.com/scolladon/sfdx-git-delta/commit/fa374df4e4a84b64174d4c4d19ea3c8d2fb5500b))
* **config:** resolve the API version deterministically without network calls for pins ([f0f4860](https://github.com/scolladon/sfdx-git-delta/commit/f0f48606417a816e1c575d16854814b535d5e1da))
* memoise the pending tree walk so concurrent callers share one flatten ([#1428](https://github.com/scolladon/sfdx-git-delta/issues/1428)) ([4605716](https://github.com/scolladon/sfdx-git-delta/commit/4605716d9562e3d5f78b1c290b99d3a9d2c7797c))
* **metadata:** key the cancellation index on component identity ([#1414](https://github.com/scolladon/sfdx-git-delta/issues/1414)) ([2c00aef](https://github.com/scolladon/sfdx-git-delta/commit/2c00aeff82f1e69debeefd815433bcd1f19d4ce1))
* **metadata:** let an ignored addition cancel its deletion when no file of its component survives ([#1419](https://github.com/scolladon/sfdx-git-delta/issues/1419)) ([05bac7c](https://github.com/scolladon/sfdx-git-delta/commit/05bac7c86eee458cb2f2f732694bffe8ce321dbe))
* **object-translation:** resolve component name for flat objectTranslation layout ([#1408](https://github.com/scolladon/sfdx-git-delta/issues/1408)) ([d008dab](https://github.com/scolladon/sfdx-git-delta/commit/d008dab67ee400bfff7df987198e7d316b7846c3))
* reject a --from/--to revision that does not resolve to a commit ([#1429](https://github.com/scolladon/sfdx-git-delta/issues/1429)) ([43f1000](https://github.com/scolladon/sfdx-git-delta/commit/43f100031f9afccc5a9f2b77d76c8a9edc11a8b8))

## [7.4.0](https://github.com/scolladon/sfdx-git-delta/compare/v7.3.0...v7.4.0) (2026-08-24)


### Features

* **git-adapter:** support reftable and sha256 repositories ([#1394](https://github.com/scolladon/sfdx-git-delta/issues/1394)) ([27d9825](https://github.com/scolladon/sfdx-git-delta/commit/27d9825a80153f778cb3408e21484ce1e34235d1))

## [7.3.0](https://github.com/scolladon/sfdx-git-delta/compare/v7.2.0...v7.3.0) (2026-08-17)


### Features

* add --merge-base flag for common-ancestor diffs ([#1383](https://github.com/scolladon/sfdx-git-delta/issues/1383)) ([8e71ba5](https://github.com/scolladon/sfdx-git-delta/commit/8e71ba57e0b8859b45da14bfcc3d2bc13975def9))

## [7.2.0](https://github.com/scolladon/sfdx-git-delta/compare/v7.1.0...v7.2.0) (2026-08-06)


### Features

* **source-dir:** validate pathspecs, restore literal scoping and warn on unmatched scopes ([#1373](https://github.com/scolladon/sfdx-git-delta/issues/1373)) ([9db1e1a](https://github.com/scolladon/sfdx-git-delta/commit/9db1e1a22770469544ff1f7aebc459cff81fca03)), closes [#1371](https://github.com/scolladon/sfdx-git-delta/issues/1371)

## [7.1.0](https://github.com/scolladon/sfdx-git-delta/compare/v7.0.1...v7.1.0) (2026-08-01)


### Features

* replace subprocess git backend with in-process tsgit engine ([#1367](https://github.com/scolladon/sfdx-git-delta/issues/1367)) ([af1a7f5](https://github.com/scolladon/sfdx-git-delta/commit/af1a7f5c2cdf5d106a486c858dd3d73ed0a4ac9b))


### Bug Fixes

* stop packaging in-file containers with no surviving change ([#1363](https://github.com/scolladon/sfdx-git-delta/issues/1363)) ([7da20c9](https://github.com/scolladon/sfdx-git-delta/commit/7da20c9acaedd83a614a3991e2084e93d2b8304a))

## [7.0.1](https://github.com/scolladon/sfdx-git-delta/compare/v7.0.0...v7.0.1) (2026-07-13)


### Bug Fixes

* restore npm publish after npm 12 removed the shrinkwrap command ([#1358](https://github.com/scolladon/sfdx-git-delta/issues/1358)) ([65cef14](https://github.com/scolladon/sfdx-git-delta/commit/65cef14709bcdae1e19f25eb15b885d875beaedb))

## [7.0.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.45.1...v7.0.0) (2026-07-13)


### ⚠ BREAKING CHANGES

* support node 22/24/26, lint dependency engines, upgrade deps ([#1354](https://github.com/scolladon/sfdx-git-delta/issues/1354))

### Features

* **metadata:** support IdpConfiguration ([51e0f9d](https://github.com/scolladon/sfdx-git-delta/commit/51e0f9ddad86564213e0047a04c1201c6e8e6ace))
* **metadata:** support UiWidgetBundle ([01c409b](https://github.com/scolladon/sfdx-git-delta/commit/01c409bcbaf045a4ac56f91f6918cf90a8b0b174))


### Bug Fixes

* **metadata:** ship full content folder for page-scoped DigitalExperience ([#1357](https://github.com/scolladon/sfdx-git-delta/issues/1357)) ([c297160](https://github.com/scolladon/sfdx-git-delta/commit/c29716076ff829809ac46176b495f5b8b0675cf0))


### Build System

* support node 22/24/26, lint dependency engines, upgrade deps ([#1354](https://github.com/scolladon/sfdx-git-delta/issues/1354)) ([ce8ed4a](https://github.com/scolladon/sfdx-git-delta/commit/ce8ed4ac3360420c5d65f39dd8925f0c7db86463))

## [6.45.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.45.0...v6.45.1) (2026-06-26)


### Bug Fixes

* copy objectTranslation parent file when only field translation changes ([#1343](https://github.com/scolladon/sfdx-git-delta/issues/1343)) ([4a87d2f](https://github.com/scolladon/sfdx-git-delta/commit/4a87d2f2da3e6412a9b12843491d437b9aabf04d))

## [6.45.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.44.6...v6.45.0) (2026-06-17)


### Features

* **metadata:** refresh SDR registry to 12.36.3 ([24dd522](https://github.com/scolladon/sfdx-git-delta/commit/24dd5222d3e6dab66cc832efd7cfea252a4a4f72))


### Bug Fixes

* escape XML entities in generated manifest member names ([#1332](https://github.com/scolladon/sfdx-git-delta/issues/1332)) ([8eebeb2](https://github.com/scolladon/sfdx-git-delta/commit/8eebeb2108c3ee0cdd2cb7b0d56bd0806303d921))
* resolve nested Wave (and virtual content-container) files dropped from package.xml ([#1335](https://github.com/scolladon/sfdx-git-delta/issues/1335)) ([fff83dd](https://github.com/scolladon/sfdx-git-delta/commit/fff83dd78daf35ea87019f56f2dc31e5d6e568d1))

## [6.44.6](https://github.com/scolladon/sfdx-git-delta/compare/v6.44.5...v6.44.6) (2026-06-15)


### Bug Fixes

* **deps:** remove all unnecessary overrides and improve knip config ([#1329](https://github.com/scolladon/sfdx-git-delta/issues/1329)) ([e224401](https://github.com/scolladon/sfdx-git-delta/commit/e2244016f958ce9be10e89ebd2996fb50ba2d51e))

## [6.44.5](https://github.com/scolladon/sfdx-git-delta/compare/v6.44.4...v6.44.5) (2026-06-04)


### Bug Fixes

* detect changes in nested content-container folders (StaticResource, bundles) ([#1322](https://github.com/scolladon/sfdx-git-delta/issues/1322)) ([e41f345](https://github.com/scolladon/sfdx-git-delta/commit/e41f345c2d38045109082da6beccd4789a2d6076))

## [6.44.4](https://github.com/scolladon/sfdx-git-delta/compare/v6.44.3...v6.44.4) (2026-05-28)


### Bug Fixes

* degrade gracefully when latest API version lookup is unreachable ([#1318](https://github.com/scolladon/sfdx-git-delta/issues/1318)) ([9e787d0](https://github.com/scolladon/sfdx-git-delta/commit/9e787d0616ee26e398ce3147fbdce39432d3ed1b))

## [6.44.3](https://github.com/scolladon/sfdx-git-delta/compare/v6.44.2...v6.44.3) (2026-05-25)


### Bug Fixes

* **deps:** pin direct dependencies to exact versions ([#1314](https://github.com/scolladon/sfdx-git-delta/issues/1314)) ([5c17487](https://github.com/scolladon/sfdx-git-delta/commit/5c174875b570fa5789409432f2a8c497cf7cc256))

## [6.44.2](https://github.com/scolladon/sfdx-git-delta/compare/v6.44.1...v6.44.2) (2026-05-15)


### Bug Fixes

* **metadata:** emit page-scoped DigitalExperience members ([#1305](https://github.com/scolladon/sfdx-git-delta/issues/1305)) ([ef64856](https://github.com/scolladon/sfdx-git-delta/commit/ef64856d32536f53ff7b75ec7746d87a2755512d))

## [6.44.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.44.0...v6.44.1) (2026-05-07)


### Bug Fixes

* **metadata:** emit parent container in package.xml when generateDelta is off ([#1298](https://github.com/scolladon/sfdx-git-delta/issues/1298)) ([380a8e0](https://github.com/scolladon/sfdx-git-delta/commit/380a8e00ad7823701a550933fcc91edbbd481f30))

## [6.44.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.43.0...v6.44.0) (2026-04-29)


### Features

* **metadata:** bump @salesforce/source-deploy-retrieve from 12.34.5 to 12.35.0 ([#1288](https://github.com/scolladon/sfdx-git-delta/issues/1288)) ([b8860d7](https://github.com/scolladon/sfdx-git-delta/commit/b8860d7510756f187eb3c43152cd18471aba6a8e))

## [6.43.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.42.0...v6.43.0) (2026-04-27)


### Features

* **pipeline:** streaming I/O end-to-end + txml + lookup caches ([#1284](https://github.com/scolladon/sfdx-git-delta/issues/1284)) ([df3c833](https://github.com/scolladon/sfdx-git-delta/commit/df3c8330076517fa1fdc9f73e60ce1ac54867ab2))

## [6.42.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.41.2...v6.42.0) (2026-04-23)


### Features

* --changes-manifest for review-centric change-kind output ([#1281](https://github.com/scolladon/sfdx-git-delta/issues/1281)) ([01f7413](https://github.com/scolladon/sfdx-git-delta/commit/01f741311bf0eecee7dc6ce5b178e686dd8a28ba))
* **metadata:** bump @salesforce/source-deploy-retrieve from 12.32.8 to 12.32.9 ([#1279](https://github.com/scolladon/sfdx-git-delta/issues/1279)) ([f115111](https://github.com/scolladon/sfdx-git-delta/commit/f1151114b74c4dfa94db3472dec4f08391acb0d6))
* **metadata:** bump @salesforce/source-deploy-retrieve from 12.32.9 to 12.34.0 ([#1282](https://github.com/scolladon/sfdx-git-delta/issues/1282)) ([830c0fa](https://github.com/scolladon/sfdx-git-delta/commit/830c0faa6167e1e01bb90ab4a55816d5e09d6765))

## [6.41.2](https://github.com/scolladon/sfdx-git-delta/compare/v6.41.1...v6.41.2) (2026-04-18)


### Bug Fixes

* code quality, performance, security, test and CI issues ([#1277](https://github.com/scolladon/sfdx-git-delta/issues/1277)) ([9c52b16](https://github.com/scolladon/sfdx-git-delta/commit/9c52b16f10b012016d13e2d474fdaa17b3cb7e6b))

## [6.41.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.41.0...v6.41.1) (2026-04-10)


### Bug Fixes

* **perf:** replace XML parser with flexible-xml-parser for ~2.5x speedup ([#1272](https://github.com/scolladon/sfdx-git-delta/issues/1272)) ([07f6f4b](https://github.com/scolladon/sfdx-git-delta/commit/07f6f4b647998f863f452797b2ae2ec853b0f6ac))

## [6.41.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.40.0...v6.41.0) (2026-03-31)


### Features

* **metadata:** bump @salesforce/source-deploy-retrieve from 12.31.31 to 12.32.1 ([#1262](https://github.com/scolladon/sfdx-git-delta/issues/1262)) ([9b77b12](https://github.com/scolladon/sfdx-git-delta/commit/9b77b121e1475ec43e15066251ed919197ac835c))

## [6.40.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.39.0...v6.40.0) (2026-03-27)


### Features

* **metadata:** bump @salesforce/source-deploy-retrieve from 12.31.25 to 12.31.30 ([#1257](https://github.com/scolladon/sfdx-git-delta/issues/1257)) ([f859b77](https://github.com/scolladon/sfdx-git-delta/commit/f859b77f3fb32249810c9fd73e71dfa157426718))

## [6.39.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.38.0...v6.39.0) (2026-03-25)


### Features

* **metadata:** bump @salesforce/source-deploy-retrieve from 12.31.24 to 12.31.25 ([#1254](https://github.com/scolladon/sfdx-git-delta/issues/1254)) ([fa4d7be](https://github.com/scolladon/sfdx-git-delta/commit/fa4d7beb33dc0bc4e4ffc8a9710e43263b837b11))

## [6.38.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.37.0...v6.38.0) (2026-03-23)


### Features

* **metadata:** bump @salesforce/source-deploy-retrieve from 12.31.23 to 12.31.24 ([#1252](https://github.com/scolladon/sfdx-git-delta/issues/1252)) ([3d2a244](https://github.com/scolladon/sfdx-git-delta/commit/3d2a244cd8966c54730fda1e1d1fe1349998f53b))

## [6.37.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.36.0...v6.37.0) (2026-03-20)


### Features

* **metadata:** bump @salesforce/source-deploy-retrieve from 12.31.22 to 12.31.23 ([#1250](https://github.com/scolladon/sfdx-git-delta/issues/1250)) ([bc8a274](https://github.com/scolladon/sfdx-git-delta/commit/bc8a2741637ff105c461122724f106555d918f7e))

## [6.36.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.35.0...v6.36.0) (2026-03-19)


### Features

* **metadata:** bump @salesforce/source-deploy-retrieve from 12.31.21 to 12.31.22 ([#1248](https://github.com/scolladon/sfdx-git-delta/issues/1248)) ([d53250e](https://github.com/scolladon/sfdx-git-delta/commit/d53250ee133868c120bb1a9b26a6b500f7018144))

## [6.35.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.34.0...v6.35.0) (2026-03-12)


### Features

* **metadata:** bump @salesforce/source-deploy-retrieve from 12.31.19 to 12.31.21 ([#1245](https://github.com/scolladon/sfdx-git-delta/issues/1245)) ([007885d](https://github.com/scolladon/sfdx-git-delta/commit/007885ddfbce2a9b4beab0c4511dd6ce1c07e13d))

## [6.34.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.33.1...v6.34.0) (2026-03-10)


### Features

* **metadata:** bump @salesforce/source-deploy-retrieve from 12.31.16 to 12.31.19 ([#1243](https://github.com/scolladon/sfdx-git-delta/issues/1243)) ([11b4e79](https://github.com/scolladon/sfdx-git-delta/commit/11b4e7975abc44b2f1c3551d777b7a3dd510a0b6))

## [6.33.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.33.0...v6.33.1) (2026-03-07)


### Bug Fixes

* support nested folders for all kind of handlers ([#1239](https://github.com/scolladon/sfdx-git-delta/issues/1239)) ([2168ad0](https://github.com/scolladon/sfdx-git-delta/commit/2168ad098cee88fb63eaa0b26d9005d3f80d291e))


### Performance Improvements

* improve I/O operations management ([#1242](https://github.com/scolladon/sfdx-git-delta/issues/1242)) ([fe2c967](https://github.com/scolladon/sfdx-git-delta/commit/fe2c96797f22e581dcacc185f4037602bd4d3d75))

## [6.33.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.32.4...v6.33.0) (2026-03-04)


### Features

* support `AiAuthoringBundle` metadata with dynamic handler resolution ([#1234](https://github.com/scolladon/sfdx-git-delta/issues/1234)) ([a57f8fb](https://github.com/scolladon/sfdx-git-delta/commit/a57f8fbf8e6cb5c31139d43d31dc6027914f0078))


### Bug Fixes

* use `idle()` instead of `length()` to guard queue drain ([#1236](https://github.com/scolladon/sfdx-git-delta/issues/1236)) ([de82ee4](https://github.com/scolladon/sfdx-git-delta/commit/de82ee40d81f8983dae77de64c181d19510e85bf))

## [6.32.4](https://github.com/scolladon/sfdx-git-delta/compare/v6.32.3...v6.32.4) (2026-02-27)


### Bug Fixes

* resolve holder folder for decomposePermissionSetBeta ([#1227](https://github.com/scolladon/sfdx-git-delta/issues/1227)) ([191c1ea](https://github.com/scolladon/sfdx-git-delta/commit/191c1ea7ba8220ddcbf2fa05b23e2931693651d6))
* use deepest directory match in metadata lookup ([#1229](https://github.com/scolladon/sfdx-git-delta/issues/1229)) ([7f0122a](https://github.com/scolladon/sfdx-git-delta/commit/7f0122abccf4163677e73d23f81876ee46fe913a))

## [6.32.3](https://github.com/scolladon/sfdx-git-delta/compare/v6.32.2...v6.32.3) (2026-02-25)


### Bug Fixes

* filter aliased folder types in SDRMetadataAdapter ([#1222](https://github.com/scolladon/sfdx-git-delta/issues/1222)) ([da6ea2a](https://github.com/scolladon/sfdx-git-delta/commit/da6ea2ae5424ac3befe806139c8bd3fe827a01c1))

## [6.32.2](https://github.com/scolladon/sfdx-git-delta/compare/v6.32.1...v6.32.2) (2026-02-20)


### Bug Fixes

* single-file static resources include all resources in delta ([#1219](https://github.com/scolladon/sfdx-git-delta/issues/1219)) ([50c9dcf](https://github.com/scolladon/sfdx-git-delta/commit/50c9dcfdfdae236d238e1e23674dcad41b2c1722))
* use numstat to filter whitespace-only changes with `-W` flag ([#1217](https://github.com/scolladon/sfdx-git-delta/issues/1217)) ([d5cda86](https://github.com/scolladon/sfdx-git-delta/commit/d5cda8609bef1d2a2939082ebdae73db7f4822e9))

## [6.32.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.32.0...v6.32.1) (2026-02-18)


### Bug Fixes

* reduce [@log](https://github.com/log) decorator volume to prevent thread-stream flush timeout ([#1215](https://github.com/scolladon/sfdx-git-delta/issues/1215)) ([181a27d](https://github.com/scolladon/sfdx-git-delta/commit/181a27dbdbdc10412ebc10b67529f619f908799c))

## [6.32.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.31.0...v6.32.0) (2026-02-15)


### Features

* metadata repository based on SDR ([#1195](https://github.com/scolladon/sfdx-git-delta/issues/1195)) ([9e2ed07](https://github.com/scolladon/sfdx-git-delta/commit/9e2ed07b40c6a57779e0b20530d5672551e37e73))


### Bug Fixes

* meaningful error for malformed XML in InFile processing ([#1212](https://github.com/scolladon/sfdx-git-delta/issues/1212)) ([2d5aa20](https://github.com/scolladon/sfdx-git-delta/commit/2d5aa20726c92b61cd2c7adbb2affd652f3364c6))
* support resource metadata detection in non-standard paths ([#1198](https://github.com/scolladon/sfdx-git-delta/issues/1198)) ([014faef](https://github.com/scolladon/sfdx-git-delta/commit/014faef4e19613aef0a7e6bcb036681a54960f5d))

## [6.31.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.30.0...v6.31.0) (2026-02-12)


### Features

* support `FieldServiceMobileConfig` metadata ([#1201](https://github.com/scolladon/sfdx-git-delta/issues/1201)) ([e6d51a5](https://github.com/scolladon/sfdx-git-delta/commit/e6d51a592ab5a034c00e3b5d78289d35eced3de4))

## [6.30.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.29.0...v6.30.0) (2026-02-04)


### Features

* support `StageManagement` metadatas ([#1185](https://github.com/scolladon/sfdx-git-delta/issues/1185)) ([3914242](https://github.com/scolladon/sfdx-git-delta/commit/3914242a6bfd48800b1766b4c1a2cf686ff637b9))

## [6.29.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.28.0...v6.29.0) (2026-02-03)


### Features

* support `ServiceProcess` metadata ([#1182](https://github.com/scolladon/sfdx-git-delta/issues/1182)) ([57e6e8d](https://github.com/scolladon/sfdx-git-delta/commit/57e6e8d8435dadba9d4c3c309928d32949009c62))

## [6.28.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.27.0...v6.28.0) (2026-01-19)


### Features

* support `PricingRecipe` metadata ([#1174](https://github.com/scolladon/sfdx-git-delta/issues/1174)) ([e88e447](https://github.com/scolladon/sfdx-git-delta/commit/e88e447506573ad456f545ae517092a94449c683))

## [6.27.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.26.0...v6.27.0) (2026-01-14)


### Features

* support DecisionMatrixDefinitionVersion metadata ([#1170](https://github.com/scolladon/sfdx-git-delta/issues/1170)) ([c85e8a4](https://github.com/scolladon/sfdx-git-delta/commit/c85e8a45de280d65081375b8dc6ec03c2f238ba7))

## [6.26.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.25.0...v6.26.0) (2026-01-14)


### Features

* support Spring 26 ([#1167](https://github.com/scolladon/sfdx-git-delta/issues/1167)) ([67920e1](https://github.com/scolladon/sfdx-git-delta/commit/67920e19700d3733a459d56595da929a2bc83b62))

## [6.25.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.24.0...v6.25.0) (2026-01-09)


### Features

* support `Search` Metadata ([#1164](https://github.com/scolladon/sfdx-git-delta/issues/1164)) ([5c97d47](https://github.com/scolladon/sfdx-git-delta/commit/5c97d47c9023af4007ec72459ed8b9fe2b74bebd))

## [6.24.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.23.0...v6.24.0) (2025-12-03)


### Features

* support `AccountRelationshipShareRule` metadata ([#1157](https://github.com/scolladon/sfdx-git-delta/issues/1157)) ([acb35d5](https://github.com/scolladon/sfdx-git-delta/commit/acb35d565915d0c81c5644476faf0cb9e59c6ea8))

## [6.23.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.22.0...v6.23.0) (2025-10-20)


### Features

* support `SkillType` metadata ([#1150](https://github.com/scolladon/sfdx-git-delta/issues/1150)) ([ae72ef1](https://github.com/scolladon/sfdx-git-delta/commit/ae72ef1e1b4faf58ed5ebca6be563f851b5b51cb))


### Bug Fixes

* use Resource handler for `GenAiPlannerBundle` ([#1145](https://github.com/scolladon/sfdx-git-delta/issues/1145)) ([5b502cd](https://github.com/scolladon/sfdx-git-delta/commit/5b502cda8f1f1c5b4eed48059b64dd5db881a9cb))

## [6.22.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.21.0...v6.22.0) (2025-10-09)


### Features

* add `ServiceAISetup*` metadata support ([#1142](https://github.com/scolladon/sfdx-git-delta/issues/1142)) ([26b9550](https://github.com/scolladon/sfdx-git-delta/commit/26b95503afcd7b733f266289ad30dcb5cbefbe3d))

## [6.21.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.20.0...v6.21.0) (2025-09-26)


### Features

* support PaymentGatewayProvider metadata ([#1138](https://github.com/scolladon/sfdx-git-delta/issues/1138)) ([bfb739a](https://github.com/scolladon/sfdx-git-delta/commit/bfb739a83e9ab0f30bd127b257620526e145fb89))

## [6.20.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.19.0...v6.20.0) (2025-09-20)


### Features

* create logger service ([#1123](https://github.com/scolladon/sfdx-git-delta/issues/1123)) ([45b58cd](https://github.com/scolladon/sfdx-git-delta/commit/45b58cdcbb23ddc4d4e941db1dc0257ff6887904))
* implement a handler for CustomObject child ([#1131](https://github.com/scolladon/sfdx-git-delta/issues/1131)) ([47b2e05](https://github.com/scolladon/sfdx-git-delta/commit/47b2e0591f5394f2229a30861b67495556b7fb6c))

## [6.19.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.18.2...v6.19.0) (2025-09-09)


### Features

* add Winter '26 (v65) release preview support ([#1124](https://github.com/scolladon/sfdx-git-delta/issues/1124)) ([ff32c27](https://github.com/scolladon/sfdx-git-delta/commit/ff32c271ab482d0e0802c5b149c424c68680e8d4))

## [6.18.2](https://github.com/scolladon/sfdx-git-delta/compare/v6.18.1...v6.18.2) (2025-08-25)


### Bug Fixes

* more file included for "Resource" kind metadata ([#1119](https://github.com/scolladon/sfdx-git-delta/issues/1119)) ([4b41d2f](https://github.com/scolladon/sfdx-git-delta/commit/4b41d2f08942725cd1485ab547097883fb3ecc40))

## [6.18.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.18.0...v6.18.1) (2025-08-21)


### Bug Fixes

* handle core analytic folders gracefully ([#1116](https://github.com/scolladon/sfdx-git-delta/issues/1116)) ([ef139cf](https://github.com/scolladon/sfdx-git-delta/commit/ef139cf6d6562060b378e8e593a3e64f3d04ceb7))

## [6.18.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.17.0...v6.18.0) (2025-08-19)


### Features

* add `LightningTypeBundle` metadata support ([#1113](https://github.com/scolladon/sfdx-git-delta/issues/1113)) ([6306a8b](https://github.com/scolladon/sfdx-git-delta/commit/6306a8b992417d6eeaae935a6222b8a30c7876af))

## [6.17.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.16.0...v6.17.0) (2025-08-04)


### Features

* add DataCloud metadata set ([#1108](https://github.com/scolladon/sfdx-git-delta/issues/1108)) ([3d2d85d](https://github.com/scolladon/sfdx-git-delta/commit/3d2d85d20f6c1809a2d2c4c4a170b9cc776df076))

## [6.16.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.15.0...v6.16.0) (2025-07-08)


### Features

* add `EnablementProgramDefinition` metadata support ([#1101](https://github.com/scolladon/sfdx-git-delta/issues/1101)) ([97a24ed](https://github.com/scolladon/sfdx-git-delta/commit/97a24ed07c5b5b023de4eec72a76c0447784e9c6))

## [6.15.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.14.0...v6.15.0) (2025-06-30)


### Features

* end of support for node `18` ([#1082](https://github.com/scolladon/sfdx-git-delta/issues/1082)) ([7188832](https://github.com/scolladon/sfdx-git-delta/commit/7188832f670c984449950949243de9c4c74a02f5))

## [6.14.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.13.1...v6.14.0) (2025-06-26)


### Features

* add GenAiPlannerBundle metadata support starting v64.0 ([#1094](https://github.com/scolladon/sfdx-git-delta/issues/1094)) ([c41f586](https://github.com/scolladon/sfdx-git-delta/commit/c41f58651d7d35828aa625838519a4dcf071f832))

## [6.13.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.13.0...v6.13.1) (2025-06-06)


### Bug Fixes

* improve metadata path resolution for nested directories ([#1087](https://github.com/scolladon/sfdx-git-delta/issues/1087)) ([b546185](https://github.com/scolladon/sfdx-git-delta/commit/b5461856818842933ee8f826c4abc9fdc7232470))

## [6.13.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.12.0...v6.13.0) (2025-06-04)


### Features

* support multiple --source-dir flags ([#1084](https://github.com/scolladon/sfdx-git-delta/issues/1084)) ([973913d](https://github.com/scolladon/sfdx-git-delta/commit/973913dcc225d88203f2001dc3199faa319dd41e))

## [6.12.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.11.0...v6.12.0) (2025-05-30)


### Features

* add ChoiceList metadata support ([#1079](https://github.com/scolladon/sfdx-git-delta/issues/1079)) ([b94b56f](https://github.com/scolladon/sfdx-git-delta/commit/b94b56fc9cbeae864e0abc271726ed22e5b57cab))

## [6.11.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.10.0...v6.11.0) (2025-05-21)


### Features

* add `DocumentTemplate` metadata support ([#1077](https://github.com/scolladon/sfdx-git-delta/issues/1077)) ([3de90c9](https://github.com/scolladon/sfdx-git-delta/commit/3de90c9664b8198ccef19e2551e40b622156541f))

## [6.10.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.9.0...v6.10.0) (2025-05-21)


### Features

* add `DocumentGenerationSetting` metadata support ([#1074](https://github.com/scolladon/sfdx-git-delta/issues/1074)) ([8ed4fbd](https://github.com/scolladon/sfdx-git-delta/commit/8ed4fbdddfa649ed40f55334b7393499c63824e5))

## [6.9.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.8.0...v6.9.0) (2025-05-21)


### Features

* add Salesforce Contract metadata support ([#1070](https://github.com/scolladon/sfdx-git-delta/issues/1070)) ([75c9bc8](https://github.com/scolladon/sfdx-git-delta/commit/75c9bc8f5f5a233e4e41ca3c596dc42b4dcc56cb))


### Bug Fixes

* large xml file parsing flaky concurrent issue ([#1061](https://github.com/scolladon/sfdx-git-delta/issues/1061)) ([d24d5dd](https://github.com/scolladon/sfdx-git-delta/commit/d24d5dd5bbd91ba80cd0c2dd5adfe171e77da401))

## [6.8.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.7.0...v6.8.0) (2025-05-18)


### Features

* add support for `DataCloud` metadata ([#1056](https://github.com/scolladon/sfdx-git-delta/issues/1056)) ([6f68281](https://github.com/scolladon/sfdx-git-delta/commit/6f68281c6c4efb54a9754ef73fa718485915252a))


### Bug Fixes

* profile sub elements declaration ([#1068](https://github.com/scolladon/sfdx-git-delta/issues/1068)) ([eddcba5](https://github.com/scolladon/sfdx-git-delta/commit/eddcba587d99b5554f716581a7eaaefb8f1e31c7))

## [6.7.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.6.0...v6.7.0) (2025-05-12)


### Features

* add Summer '25 (v63) release preview support ([#1064](https://github.com/scolladon/sfdx-git-delta/issues/1064)) ([0d8ccaa](https://github.com/scolladon/sfdx-git-delta/commit/0d8ccaa5cc51169a1de95ec90d43a0cd489b3738))

## [6.6.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.5.1...v6.6.0) (2025-04-12)


### Features

* improve metadatadiff performance ([#1047](https://github.com/scolladon/sfdx-git-delta/issues/1047)) ([951d5c2](https://github.com/scolladon/sfdx-git-delta/commit/951d5c22bb7efc844dbebfb03da6d43c1ecc3356))

## [6.5.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.5.0...v6.5.1) (2025-04-02)


### Bug Fixes

* do not copy empty metadata ([#1040](https://github.com/scolladon/sfdx-git-delta/issues/1040)) ([4aeaea6](https://github.com/scolladon/sfdx-git-delta/commit/4aeaea69e8f77cd98f63b2b6975af26f31419792))

## [6.5.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.4.0...v6.5.0) (2025-03-21)


### Features

* add `PublicKeyCertificate` metadata support ([#1036](https://github.com/scolladon/sfdx-git-delta/issues/1036)) ([a2e163f](https://github.com/scolladon/sfdx-git-delta/commit/a2e163fb0e1df6ccd79d4d63255abbfe538dada9))

## [6.4.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.3.0...v6.4.0) (2025-03-13)


### Features

* add ExternalAuthIdentityProvider support ([#1031](https://github.com/scolladon/sfdx-git-delta/issues/1031)) ([c43c66a](https://github.com/scolladon/sfdx-git-delta/commit/c43c66aaf8ebf6850949e119481100a626e84421))

## [6.3.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.2.1...v6.3.0) (2025-02-04)


### Features

* implementation of the ContainedDecomposed type ([#1006](https://github.com/scolladon/sfdx-git-delta/issues/1006)) ([67071e2](https://github.com/scolladon/sfdx-git-delta/commit/67071e2120a36f88bf25237951dd5e7bd495d80c))


### Bug Fixes

* parent file inclusion for Decomposed type ([#1002](https://github.com/scolladon/sfdx-git-delta/issues/1002)) ([e5f2a27](https://github.com/scolladon/sfdx-git-delta/commit/e5f2a27af18a78fca83031bd4ff216e2941a0487))

## [6.2.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.2.0...v6.2.1) (2025-01-23)


### Bug Fixes

* add `WorkflowFlowAction` to sub-object types ([#995](https://github.com/scolladon/sfdx-git-delta/issues/995)) ([2a50655](https://github.com/scolladon/sfdx-git-delta/commit/2a5065581029fe7e9d3b7bd7dd6beddcf539db30))

## [6.2.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.1.1...v6.2.0) (2025-01-23)


### Features

* add `WorkflowFlowActions` metadata support ([#991](https://github.com/scolladon/sfdx-git-delta/issues/991)) ([4c2bce2](https://github.com/scolladon/sfdx-git-delta/commit/4c2bce2b1cee1af327dd909ae0bf69a0391d5cb6))

## [6.1.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.1.0...v6.1.1) (2025-01-16)


### Bug Fixes

* check for commit ref for `--to` and `--from` parameters ([#985](https://github.com/scolladon/sfdx-git-delta/issues/985)) ([4768ed8](https://github.com/scolladon/sfdx-git-delta/commit/4768ed8c4235d524e1eac159119a97891e9370f2))

## [6.1.0](https://github.com/scolladon/sfdx-git-delta/compare/v6.0.2...v6.1.0) (2025-01-14)


### Features

* add `Summer '25` `(v63)` release preview support ([#987](https://github.com/scolladon/sfdx-git-delta/issues/987)) ([887d818](https://github.com/scolladon/sfdx-git-delta/commit/887d81837a5de1cf9e213955fe8ea5ee2d93ec2f))

## [6.0.2](https://github.com/scolladon/sfdx-git-delta/compare/v6.0.1...v6.0.2) (2025-01-09)


### Bug Fixes

* how warnings are displayed ([#983](https://github.com/scolladon/sfdx-git-delta/issues/983)) ([6ca1c7d](https://github.com/scolladon/sfdx-git-delta/commit/6ca1c7d967fed453a99ac2831134c64517d7ed13))

## [6.0.1](https://github.com/scolladon/sfdx-git-delta/compare/v6.0.0...v6.0.1) (2025-01-09)


### Bug Fixes

* add `--loglevel` breaking change explanation ([#978](https://github.com/scolladon/sfdx-git-delta/issues/978)) ([f99eec6](https://github.com/scolladon/sfdx-git-delta/commit/f99eec6100ea8153aa5946be7d154703a106bc4c))
* format of `--api-version` parameter ([#977](https://github.com/scolladon/sfdx-git-delta/issues/977)) ([ce699b2](https://github.com/scolladon/sfdx-git-delta/commit/ce699b21dc5b269f95c41136991c475cdf1e092a))

## [6.0.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.52.0...v6.0.0) (2025-01-07)


### ⚠ BREAKING CHANGES

* migrate to plugin v2 ([#924](https://github.com/scolladon/sfdx-git-delta/issues/924))

### Features

* migrate to plugin v2 ([#924](https://github.com/scolladon/sfdx-git-delta/issues/924)) ([9841ce3](https://github.com/scolladon/sfdx-git-delta/commit/9841ce39ab56eee1386f04091842869beda1dcc7))

## [5.52.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.51.1...v5.52.0) (2024-12-23)


### Features

* add ApplicationRecordTypeConfig metadata support ([#969](https://github.com/scolladon/sfdx-git-delta/issues/969)) ([8cda753](https://github.com/scolladon/sfdx-git-delta/commit/8cda75328e48325c469be9af9805d4763c266332))

## [5.51.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.51.0...v5.51.1) (2024-12-18)


### Bug Fixes

* metadata definition for `ExpressionSetDefinitionVersion` ([#965](https://github.com/scolladon/sfdx-git-delta/issues/965)) ([c49df86](https://github.com/scolladon/sfdx-git-delta/commit/c49df864385aabbd2ce25247963a750397fa8bbd))

## [5.51.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.50.0...v5.51.0) (2024-12-12)


### Features

* add Expression Set metadatas support ([#960](https://github.com/scolladon/sfdx-git-delta/issues/960)) ([6988778](https://github.com/scolladon/sfdx-git-delta/commit/6988778d7cedba8a89ab8f897c802c10a67ff734))

## [5.50.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.49.4...v5.50.0) (2024-12-06)


### Features

* add `ExternalClientApplication` metadata support ([#956](https://github.com/scolladon/sfdx-git-delta/issues/956)) ([05bd9e6](https://github.com/scolladon/sfdx-git-delta/commit/05bd9e6facb99001e251cd4ea59071b64b756fed))
* prune `layoutAssignments`, `loginHours` and `loginIpRanges` ([#954](https://github.com/scolladon/sfdx-git-delta/issues/954)) ([7d1804d](https://github.com/scolladon/sfdx-git-delta/commit/7d1804d16ebff87ee78a5c88a210eac7d26b59df))

## [5.49.4](https://github.com/scolladon/sfdx-git-delta/compare/v5.49.3...v5.49.4) (2024-11-14)


### Bug Fixes

* implementation issues with large repository ([#951](https://github.com/scolladon/sfdx-git-delta/issues/951)) ([fb6310f](https://github.com/scolladon/sfdx-git-delta/commit/fb6310f2dde56702a7b9542b4823732705cafc63))

## [5.49.3](https://github.com/scolladon/sfdx-git-delta/compare/v5.49.2...v5.49.3) (2024-11-12)


### Bug Fixes

* git compatibility issue with large repository on windows ([#947](https://github.com/scolladon/sfdx-git-delta/issues/947)) ([4728132](https://github.com/scolladon/sfdx-git-delta/commit/4728132a88f13f167259c0e94564014012482770))

## [5.49.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.49.1...v5.49.2) (2024-11-04)


### Bug Fixes

* workflow `KnowledgePublish` decomposed sub type suffix ([#944](https://github.com/scolladon/sfdx-git-delta/issues/944)) ([ce80054](https://github.com/scolladon/sfdx-git-delta/commit/ce80054fd4aa47a8ca24bce5fde5deb542c96179))

## [5.49.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.49.0...v5.49.1) (2024-11-04)


### Bug Fixes

* decomposed workflow sub types definition ([#942](https://github.com/scolladon/sfdx-git-delta/issues/942)) ([5e3ded6](https://github.com/scolladon/sfdx-git-delta/commit/5e3ded6195f84dc3ad23c214051bcd41354b08c7))

## [5.49.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.48.0...v5.49.0) (2024-10-19)


### Features

* communicate new v6 plugin version ([#937](https://github.com/scolladon/sfdx-git-delta/issues/937)) ([6ac8bb7](https://github.com/scolladon/sfdx-git-delta/commit/6ac8bb7d72b5818f019aa41992a15a576d9630d5))

## [5.48.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.47.0...v5.48.0) (2024-10-18)


### Features

* support apexEmailNotification metadata ([#934](https://github.com/scolladon/sfdx-git-delta/issues/934)) ([0bdb80d](https://github.com/scolladon/sfdx-git-delta/commit/0bdb80d932a3ffa0c7b568ebb36ee42b33649e88))

## [5.47.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.46.0...v5.47.0) (2024-10-08)


### Features

* add new GenAI metadata definition ([#930](https://github.com/scolladon/sfdx-git-delta/issues/930)) ([8e0e4bd](https://github.com/scolladon/sfdx-git-delta/commit/8e0e4bd732050715c4ed69611148e13ac8a7d6d1))

## [5.46.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.45.0...v5.46.0) (2024-10-01)


### Features

* add BriefCaseDefinition metadata support ([#926](https://github.com/scolladon/sfdx-git-delta/issues/926)) ([32ab3a3](https://github.com/scolladon/sfdx-git-delta/commit/32ab3a37459e767ee2b62905ed25bde278d7fc78))

## [5.45.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.44.0...v5.45.0) (2024-09-20)


### Features

* add `SearchCustomization` metadata support ([#921](https://github.com/scolladon/sfdx-git-delta/issues/921)) ([f0ee037](https://github.com/scolladon/sfdx-git-delta/commit/f0ee037f5e682cff33d481797c693cd3e91fc6c9))

## [5.44.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.43.0...v5.44.0) (2024-09-13)


### Features

* add `FeatureParameter` metadata support ([#915](https://github.com/scolladon/sfdx-git-delta/issues/915)) ([f3c9ca2](https://github.com/scolladon/sfdx-git-delta/commit/f3c9ca228767fa7788a804f5f02e2f402a421c73))

## [5.43.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.42.1...v5.43.0) (2024-09-04)


### Features

* add `Winter '25` `(v62)` release preview support ([#909](https://github.com/scolladon/sfdx-git-delta/issues/909)) ([a642a27](https://github.com/scolladon/sfdx-git-delta/commit/a642a27b451fe8e07dbf26c91ed287fda4d87305))

## [5.42.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.42.0...v5.42.1) (2024-08-26)


### Bug Fixes

* suffix based translation file detection and output subDir ([#901](https://github.com/scolladon/sfdx-git-delta/issues/901)) ([4723352](https://github.com/scolladon/sfdx-git-delta/commit/4723352894e481fb09310464bd73022a7d9793f9))

## [5.42.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.41.0...v5.42.0) (2024-08-05)


### Features

* add ConversationMessageDefinition metadata support ([#899](https://github.com/scolladon/sfdx-git-delta/issues/899)) ([50188cf](https://github.com/scolladon/sfdx-git-delta/commit/50188cfca81f808491ba56b0e4940d3285d266e9))

## [5.41.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.40.2...v5.41.0) (2024-08-02)


### Features

* warn when a flow is deleted ([#894](https://github.com/scolladon/sfdx-git-delta/issues/894)) ([0f186ce](https://github.com/scolladon/sfdx-git-delta/commit/0f186ce130e51e1c3197a0c9158d2b80dcff9f24))


### Bug Fixes

* issue copying resource, meta and folder for resource type ([#896](https://github.com/scolladon/sfdx-git-delta/issues/896)) ([10fd87a](https://github.com/scolladon/sfdx-git-delta/commit/10fd87a02eb3caf4b377abfcdefd7625f808dd61))

## [5.40.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.40.1...v5.40.2) (2024-06-13)


### Bug Fixes

* allow to detect resource metadata kind by extension ([#882](https://github.com/scolladon/sfdx-git-delta/issues/882)) ([61524c6](https://github.com/scolladon/sfdx-git-delta/commit/61524c61f0a5311625edef91817bdce92945a256))

## [5.40.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.40.0...v5.40.1) (2024-06-08)


### Bug Fixes

* sub directory detection when walking vcs content ([#880](https://github.com/scolladon/sfdx-git-delta/issues/880)) ([788478d](https://github.com/scolladon/sfdx-git-delta/commit/788478d1caf0cb68c58f7693238a0ef962a17058))

## [5.40.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.39.2...v5.40.0) (2024-05-16)


### Features

* support new `GenAI` metadata kind ([#865](https://github.com/scolladon/sfdx-git-delta/issues/865)) ([744abea](https://github.com/scolladon/sfdx-git-delta/commit/744abeaf9d0f608e3b4ea72560520d4e7fd3f11e))
* support preview api version `61` ([#867](https://github.com/scolladon/sfdx-git-delta/issues/867)) ([1442b32](https://github.com/scolladon/sfdx-git-delta/commit/1442b32f73cb95755cdde822b4ac8c61394a6bdb))

## [5.39.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.39.1...v5.39.2) (2024-05-06)


### Bug Fixes

* metadata type detection for subtype not packageable contained inside file ([#858](https://github.com/scolladon/sfdx-git-delta/issues/858)) ([a55a528](https://github.com/scolladon/sfdx-git-delta/commit/a55a528239631fd840ffeb57feedb7f01bdf64c6))

## [5.39.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.39.0...v5.39.1) (2024-04-22)


### Bug Fixes

* detection of `CustomMetadata` type ([#844](https://github.com/scolladon/sfdx-git-delta/issues/844)) ([412592b](https://github.com/scolladon/sfdx-git-delta/commit/412592b46b96f253cdc9ecb2af75176d73ba3fd4))

## [5.39.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.38.4...v5.39.0) (2024-04-22)


### Features

* handle decomposed type ([#825](https://github.com/scolladon/sfdx-git-delta/issues/825)) ([ec9ea59](https://github.com/scolladon/sfdx-git-delta/commit/ec9ea59d06f89057ffd1f30f1c00f03737afbdb2))

## [5.38.4](https://github.com/scolladon/sfdx-git-delta/compare/v5.38.3...v5.38.4) (2024-04-17)


### Bug Fixes

* metadata type detection on file extension ([#835](https://github.com/scolladon/sfdx-git-delta/issues/835)) ([181d8c6](https://github.com/scolladon/sfdx-git-delta/commit/181d8c6c17e28257e7697dbac056b0590f90c243))

## [5.38.3](https://github.com/scolladon/sfdx-git-delta/compare/v5.38.2...v5.38.3) (2024-04-17)


### Bug Fixes

* type detection of `EmailServicesFunction` metadata type ([#831](https://github.com/scolladon/sfdx-git-delta/issues/831)) ([8ac5518](https://github.com/scolladon/sfdx-git-delta/commit/8ac5518a802781d24f6d89482050a7e4ad223b19))

## [5.38.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.38.1...v5.38.2) (2024-03-18)


### Bug Fixes

* absolute path handling ([#815](https://github.com/scolladon/sfdx-git-delta/issues/815)) ([a926a88](https://github.com/scolladon/sfdx-git-delta/commit/a926a881818f01d85f21246bac4e5f9b7b5062a2))

## [5.38.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.38.0...v5.38.1) (2024-03-18)


### Bug Fixes

* add `@salesforce/core` implicit dependency ([#812](https://github.com/scolladon/sfdx-git-delta/issues/812)) ([fc3e5c9](https://github.com/scolladon/sfdx-git-delta/commit/fc3e5c9d12c23b235778b2031c84076141e04883))
* xml header consideration for inFile metadata type handler ([#811](https://github.com/scolladon/sfdx-git-delta/issues/811)) ([71b1217](https://github.com/scolladon/sfdx-git-delta/commit/71b1217dba9d18f71640bf0650a5f4dc4e39ffbe))

## [5.38.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.37.0...v5.38.0) (2024-03-09)


### Features

* support `DataWaveResource` metadata ([#801](https://github.com/scolladon/sfdx-git-delta/issues/801)) ([ece38af](https://github.com/scolladon/sfdx-git-delta/commit/ece38af2655c672f05b691da950312e25f84958d))

## [5.37.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.36.0...v5.37.0) (2024-02-24)


### Features

* support UserAccessPolicy metadata for v57+ ([#793](https://github.com/scolladon/sfdx-git-delta/issues/793)) ([4c46c9e](https://github.com/scolladon/sfdx-git-delta/commit/4c46c9e477a51c06eefcddbf48c796f9cef67101))

## [5.36.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.35.1...v5.36.0) (2024-01-30)


### Features

* support `WebStoreTemplate` metadata ([#775](https://github.com/scolladon/sfdx-git-delta/issues/775)) ([8a38ddf](https://github.com/scolladon/sfdx-git-delta/commit/8a38ddf4ef5f1e4ae7f43606d95ab9b6f5e25d85))

## [5.35.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.35.0...v5.35.1) (2024-01-25)


### Bug Fixes

* os api availability issue ([#764](https://github.com/scolladon/sfdx-git-delta/issues/764)) ([e6d6e34](https://github.com/scolladon/sfdx-git-delta/commit/e6d6e346a4d794e8b22a7d04224cb9858af5ec23))
* use constant for path separator ([#766](https://github.com/scolladon/sfdx-git-delta/issues/766)) ([e8cd848](https://github.com/scolladon/sfdx-git-delta/commit/e8cd84880a0c87fab0a9c63ab49793338771c39e))

## [5.35.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.34.0...v5.35.0) (2024-01-23)


### Features

* migrate to `isomorphic-git` instead of `spawn` ([#740](https://github.com/scolladon/sfdx-git-delta/issues/740)) ([2f3e188](https://github.com/scolladon/sfdx-git-delta/commit/2f3e18893563ee39b51189f0d3eed152be98eec9))
* resolve metadata type using file extension ([#750](https://github.com/scolladon/sfdx-git-delta/issues/750)) ([eb66cfc](https://github.com/scolladon/sfdx-git-delta/commit/eb66cfc8fc2438c656727d345932b07ab0b3000e))

## [5.34.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.33.0...v5.34.0) (2024-01-16)


### Features

* add `Spring'24` release preview support ([#758](https://github.com/scolladon/sfdx-git-delta/issues/758)) ([f4d7c67](https://github.com/scolladon/sfdx-git-delta/commit/f4d7c67be9d0fdc8d992cd11696be9f529eb2b6a))
* add remaining discovery framework metadata type support ([#757](https://github.com/scolladon/sfdx-git-delta/issues/757)) ([2c7e848](https://github.com/scolladon/sfdx-git-delta/commit/2c7e84839f7ab922840b5552e92f5b74beba66db))

## [5.33.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.32.0...v5.33.0) (2024-01-12)


### Features

* add `MessagingChannel` metadata support ([#754](https://github.com/scolladon/sfdx-git-delta/issues/754)) ([22aa87f](https://github.com/scolladon/sfdx-git-delta/commit/22aa87fa1fdafabdf841900aab27855fcd31947b))

## [5.32.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.31.1...v5.32.0) (2024-01-09)


### Features

* add `RecordAlertCategory` metadata support ([#752](https://github.com/scolladon/sfdx-git-delta/issues/752)) ([3ba47cc](https://github.com/scolladon/sfdx-git-delta/commit/3ba47ccb2c631875a19d48bd78adcf5d501429f2))


### Bug Fixes

* add fetch depth tips for git sha pointer error ([#748](https://github.com/scolladon/sfdx-git-delta/issues/748)) ([1753f97](https://github.com/scolladon/sfdx-git-delta/commit/1753f97fda048000690ca658d133cc58494fefcb))
* apply ignore settings when copying file ([#745](https://github.com/scolladon/sfdx-git-delta/issues/745)) ([d6f99d3](https://github.com/scolladon/sfdx-git-delta/commit/d6f99d3c8c15de8a8844d9dcab964cffab929312))
* circular dependency issues ([#749](https://github.com/scolladon/sfdx-git-delta/issues/749)) ([30ed6d2](https://github.com/scolladon/sfdx-git-delta/commit/30ed6d28e96c1f67ce5ec868391a581534dc5cb6))

## [5.31.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.31.0...v5.31.1) (2023-12-12)


### Bug Fixes

* boolean attribute and comment xml parsing ([#738](https://github.com/scolladon/sfdx-git-delta/issues/738)) ([81e65e5](https://github.com/scolladon/sfdx-git-delta/commit/81e65e51ea93b9f8bbf7a55a6a947bfe7a93c245))

## [5.31.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.30.0...v5.31.0) (2023-12-07)


### Features

* adding prediction builder ai metadata types ([#731](https://github.com/scolladon/sfdx-git-delta/issues/731)) ([b830a8f](https://github.com/scolladon/sfdx-git-delta/commit/b830a8ff4af4f2f74e772934359508f20c57b0ab))
* support `MarketingAppExtension` metadata type ([#735](https://github.com/scolladon/sfdx-git-delta/issues/735)) ([e3f9f1a](https://github.com/scolladon/sfdx-git-delta/commit/e3f9f1a67ec5b7a693d697f8f5c2797e1cfb4f69))

## [5.30.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.29.0...v5.30.0) (2023-11-21)


### Features

* add `EventRelayConfig` metadata support ([#726](https://github.com/scolladon/sfdx-git-delta/issues/726)) ([7ea47a8](https://github.com/scolladon/sfdx-git-delta/commit/7ea47a881abdfa0c44c4f0c7eae8465f7b7519da))

## [5.29.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.28.0...v5.29.0) (2023-11-17)


### Features

* add `OmniSupervisorConfig` metadata support ([#723](https://github.com/scolladon/sfdx-git-delta/issues/723)) ([9209972](https://github.com/scolladon/sfdx-git-delta/commit/92099726ecc676be3cc79bf43a286aae90e42a4a))

## [5.28.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.27.0...v5.28.0) (2023-11-07)


### Features

* add `DocumentType` metadata support ([#720](https://github.com/scolladon/sfdx-git-delta/issues/720)) ([218065a](https://github.com/scolladon/sfdx-git-delta/commit/218065aca9df13f513e0e4d4688759dbbf2e90de))

## [5.27.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.26.2...v5.27.0) (2023-10-17)


### Features

* support `git-lfs` ([#707](https://github.com/scolladon/sfdx-git-delta/issues/707)) ([b27abc8](https://github.com/scolladon/sfdx-git-delta/commit/b27abc8276cc7c91dbe204dae0fe7aee543f3830))

## [5.26.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.26.1...v5.26.2) (2023-10-09)


### Bug Fixes

* typescript default exported value ([#706](https://github.com/scolladon/sfdx-git-delta/issues/706)) ([1a4c518](https://github.com/scolladon/sfdx-git-delta/commit/1a4c518329e83b9346b754926148937ff9407647))

## [5.26.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.26.0...v5.26.1) (2023-10-04)


### Bug Fixes

* use default export for main module ([#702](https://github.com/scolladon/sfdx-git-delta/issues/702)) ([774b7fc](https://github.com/scolladon/sfdx-git-delta/commit/774b7fca4f121de4d364f72d5ab6e51b623d06a1))

## [5.26.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.25.2...v5.26.0) (2023-09-26)


### Features

* add v59 metadata definition ([#698](https://github.com/scolladon/sfdx-git-delta/issues/698)) ([91966d5](https://github.com/scolladon/sfdx-git-delta/commit/91966d5f213c4eac61dde09e523c3974170d8251))

## [5.25.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.25.1...v5.25.2) (2023-08-30)


### Bug Fixes

* empty inFile metadata detection ([#683](https://github.com/scolladon/sfdx-git-delta/issues/683)) ([66ef9d9](https://github.com/scolladon/sfdx-git-delta/commit/66ef9d9c6bde0153b7a3f69f228fcbdac89a0b62))

## [5.25.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.25.0...v5.25.1) (2023-08-30)


### Bug Fixes

* empty inFile metadata file generation when nothing scopable changed ([#680](https://github.com/scolladon/sfdx-git-delta/issues/680)) ([0b3413c](https://github.com/scolladon/sfdx-git-delta/commit/0b3413c0b54795dd259d5ee4f03e72bdc81054dc))

## [5.25.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.24.2...v5.25.0) (2023-08-28)


### Features

* add support for Net Zero Cloud metadata ([#675](https://github.com/scolladon/sfdx-git-delta/issues/675)) ([2982f02](https://github.com/scolladon/sfdx-git-delta/commit/2982f02ed06d48b9febded3947bd11b51cb96d62))


### Bug Fixes

* `--include` parameter for metadata contained in file ([#678](https://github.com/scolladon/sfdx-git-delta/issues/678)) ([281fa33](https://github.com/scolladon/sfdx-git-delta/commit/281fa33f7c153c87d933cb5c9095dc86d50752cb))

## [5.24.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.24.1...v5.24.2) (2023-08-08)


### Bug Fixes

* copy empty metadata file not deployable ([#667](https://github.com/scolladon/sfdx-git-delta/issues/667)) ([2d5c60c](https://github.com/scolladon/sfdx-git-delta/commit/2d5c60cf999998d467b75346e8bb4258c6ddf229))

## [5.24.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.24.0...v5.24.1) (2023-07-27)


### Bug Fixes

* stream in error without error content handling ([#662](https://github.com/scolladon/sfdx-git-delta/issues/662)) ([97ccab0](https://github.com/scolladon/sfdx-git-delta/commit/97ccab0376b67ce28e8258861c4631617788b2d5))

## [5.24.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.23.0...v5.24.0) (2023-07-07)


### Features

* add support for Health Cloud metadata ([#651](https://github.com/scolladon/sfdx-git-delta/issues/651)) ([0421f45](https://github.com/scolladon/sfdx-git-delta/commit/0421f459437890ea5d341f3eb698c658e4f6d688))

## [5.23.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.22.0...v5.23.0) (2023-06-30)


### Features

* add "Business Rules Engine" metadata support for v57+ ([#644](https://github.com/scolladon/sfdx-git-delta/issues/644)) ([7d915a2](https://github.com/scolladon/sfdx-git-delta/commit/7d915a2a57f9d3306ba16bb1f4f43f6dd25079de))

## [5.22.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.21.0...v5.22.0) (2023-06-09)


### Features

* add API v58 support ([#635](https://github.com/scolladon/sfdx-git-delta/issues/635)) ([c811567](https://github.com/scolladon/sfdx-git-delta/commit/c81156776791ff8d58bac4dad2b98e3621a734f2))

## [5.21.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.20.0...v5.21.0) (2023-06-05)


### Features

* add `SlackApp` and `ViewDefinition` metadata type ([#624](https://github.com/scolladon/sfdx-git-delta/issues/624)) ([2dd9ce8](https://github.com/scolladon/sfdx-git-delta/commit/2dd9ce809d1a114008959ed0d5caec679e3eeac5))
* ignore not deletable metadata by default ([#631](https://github.com/scolladon/sfdx-git-delta/issues/631)) ([5ff3379](https://github.com/scolladon/sfdx-git-delta/commit/5ff33797d31f2d8ada30e503c6a3036d8ba57426))

## [5.20.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.19.0...v5.20.0) (2023-05-30)


### Features

* add `ActionLauncherItemDef` for `v57.0` API ([#618](https://github.com/scolladon/sfdx-git-delta/issues/618)) ([c72c708](https://github.com/scolladon/sfdx-git-delta/commit/c72c708e923f419a2f1027eddc250a067b85b6d6))


### Bug Fixes

* how `--json` parameter output is handled ([#608](https://github.com/scolladon/sfdx-git-delta/issues/608)) ([3484e31](https://github.com/scolladon/sfdx-git-delta/commit/3484e31e64d895cc3738cf3aa046afb221208afb))

## [5.19.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.18.1...v5.19.0) (2023-05-15)


### Features

* add `LoyaltyProgramSetup` metadata ([#605](https://github.com/scolladon/sfdx-git-delta/issues/605)) ([5970905](https://github.com/scolladon/sfdx-git-delta/commit/5970905779d31911267ecb68e7c4afc9ede1e334))

## [5.18.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.18.0...v5.18.1) (2023-05-11)


### Bug Fixes

* handle `ModerationRule` and `KeywordList` with shared folder type ([#594](https://github.com/scolladon/sfdx-git-delta/issues/594)) ([770b1ba](https://github.com/scolladon/sfdx-git-delta/commit/770b1bab2a3cfcbcfb84223d427ac3679e851035))

## [5.18.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.17.1...v5.18.0) (2023-04-21)


### Features

* extend metadata content pruning to more eligible types ([#533](https://github.com/scolladon/sfdx-git-delta/issues/533)) ([2576cf7](https://github.com/scolladon/sfdx-git-delta/commit/2576cf7e53f3a961b05267f11976a3146e51498a))

## [5.17.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.17.0...v5.17.1) (2023-04-04)


### Bug Fixes

* get parent folder name portability ([#562](https://github.com/scolladon/sfdx-git-delta/issues/562)) ([49b882e](https://github.com/scolladon/sfdx-git-delta/commit/49b882ee651a03e9b53d50919904f077b983fa87))

## [5.17.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.16.0...v5.17.0) (2023-04-04)


### Features

* fast `flowTranslationProcessor` exit ([#553](https://github.com/scolladon/sfdx-git-delta/issues/553)) ([2e8f9fb](https://github.com/scolladon/sfdx-git-delta/commit/2e8f9fb6be4c6b613f0b6c42bc70278c7762d358))
* process lines related to metadata entity only ([#554](https://github.com/scolladon/sfdx-git-delta/issues/554)) ([f4c5483](https://github.com/scolladon/sfdx-git-delta/commit/f4c54834461db2de6902532fdcf70369c40a2a0e))

## [5.16.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.15.0...v5.16.0) (2023-03-31)


### Features

* add FSC `AssessmentQuestion*` metadata ([#542](https://github.com/scolladon/sfdx-git-delta/issues/542)) ([afc0d9f](https://github.com/scolladon/sfdx-git-delta/commit/afc0d9fe60de35b7f173c0c86024e82dafcaa303))


### Bug Fixes

* copy empty file from git ([#547](https://github.com/scolladon/sfdx-git-delta/issues/547)) ([577f750](https://github.com/scolladon/sfdx-git-delta/commit/577f75008bca785629b2fb4ccefeab0a392573e3))

## [5.15.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.14.0...v5.15.0) (2023-03-29)


### Features

* add DecisionTable and DecisionTableDataSetLink metadata ([#538](https://github.com/scolladon/sfdx-git-delta/issues/538)) ([d91b5ae](https://github.com/scolladon/sfdx-git-delta/commit/d91b5aedf35a007136241df69f57d7ce4d19d23f))


### Bug Fixes

* keep attributes not subject to comparison ([#539](https://github.com/scolladon/sfdx-git-delta/issues/539)) ([08cf667](https://github.com/scolladon/sfdx-git-delta/commit/08cf6677b71d0b7f41d56e1ab8b437650d758dd1))

## [5.14.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.13.3...v5.14.0) (2023-03-14)


### Features

* add support for forecasting metadata types ([#518](https://github.com/scolladon/sfdx-git-delta/issues/518)) ([89d6aa7](https://github.com/scolladon/sfdx-git-delta/commit/89d6aa793c5aea6650e1dbffc7da7cf982379df8))
* implement diff detection using file content comparison ([#511](https://github.com/scolladon/sfdx-git-delta/issues/511)) ([9bf60c5](https://github.com/scolladon/sfdx-git-delta/commit/9bf60c50e30d2ba0be7f58121404c2dabd85a303))

## [5.13.3](https://github.com/scolladon/sfdx-git-delta/compare/v5.13.2...v5.13.3) (2023-02-26)


### Bug Fixes

* `fsHelper.pathExist` when path does not exist ([#482](https://github.com/scolladon/sfdx-git-delta/issues/482)) ([fef6734](https://github.com/scolladon/sfdx-git-delta/commit/fef6734c947c7811d5d6995320f996fdfd329d2a))
* flow translation post processing ([#487](https://github.com/scolladon/sfdx-git-delta/issues/487)) ([225c435](https://github.com/scolladon/sfdx-git-delta/commit/225c4356a95fc781f4fbe938d57709a7fa795a6e))
* in file comparison while ignoring whitespace ([#478](https://github.com/scolladon/sfdx-git-delta/issues/478) ([0855dcc](https://github.com/scolladon/sfdx-git-delta/commit/0855dcc5bdae8cfe47788fd3201f9a44c9b2743c))
* typos in readme ([a3459b0](https://github.com/scolladon/sfdx-git-delta/commit/a3459b0e61cee0d270a0f4c4007316a6a6b496eb))

## [5.13.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.13.1...v5.13.2) (2023-02-16)


### Bug Fixes

* version output usage ([ea23411](https://github.com/scolladon/sfdx-git-delta/commit/ea23411d58ee24748f31a0309d85d2d42f4466e6))
* version output usage in release automation ([#467](https://github.com/scolladon/sfdx-git-delta/issues/467)) ([ea23411](https://github.com/scolladon/sfdx-git-delta/commit/ea23411d58ee24748f31a0309d85d2d42f4466e6))

## [5.13.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.13.0...v5.13.1) (2023-02-16)


### Bug Fixes

* remove escaping in the published release message ([#464](https://github.com/scolladon/sfdx-git-delta/issues/464)) ([9d80ccd](https://github.com/scolladon/sfdx-git-delta/commit/9d80ccd2cafeb89b17a87bb77a7c2dd0994fa191))

## [5.13.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.12.0...v5.13.0) (2023-02-16)


### Features

* add Industry Cloud metadata ([#461](https://github.com/scolladon/sfdx-git-delta/issues/461)) ([b5321db](https://github.com/scolladon/sfdx-git-delta/commit/b5321dbd4464957d92e87014225e433719fb87db))


### Bug Fixes

* commit lint dependencies issue ([#462](https://github.com/scolladon/sfdx-git-delta/issues/462)) ([aac9d5d](https://github.com/scolladon/sfdx-git-delta/commit/aac9d5d69a521f6eb386b51b53b6d6d6aa99d019))
* introduce chore commit type ([#463](https://github.com/scolladon/sfdx-git-delta/issues/463)) ([529441f](https://github.com/scolladon/sfdx-git-delta/commit/529441f875f5bf22505558e22d330e079e87f240))
* migrate to conventional ([529441f](https://github.com/scolladon/sfdx-git-delta/commit/529441f875f5bf22505558e22d330e079e87f240))
* publish to npm automation ([#454](https://github.com/scolladon/sfdx-git-delta/issues/454)) ([f50715f](https://github.com/scolladon/sfdx-git-delta/commit/f50715f405d108c41cd7cc2fa38d17d8ac952be6))

## [5.12.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.11.4...v5.12.0) (2023-02-14)


### Features

* add FSC metadata ([#444](https://github.com/scolladon/sfdx-git-delta/issues/444)) ([fcf9e02](https://github.com/scolladon/sfdx-git-delta/commit/fcf9e02f9f9733703f59cd3ec57c9ec69508f34f))
* bump Salesforce api version 57 ([#451](https://github.com/scolladon/sfdx-git-delta/issues/451)) ([2bf0737](https://github.com/scolladon/sfdx-git-delta/commit/2bf07376af15cca6595a8cf9d1a5ce0eeb32301c))
* implement `release-please` release workflow ([#442](https://github.com/scolladon/sfdx-git-delta/issues/442)) ([d79891b](https://github.com/scolladon/sfdx-git-delta/commit/d79891b5f01ad3a1b30a9e68846087b310bb0c83))


### Bug Fixes

* windows path separator with micromatch ([#448](https://github.com/scolladon/sfdx-git-delta/issues/448)) ([d49f161](https://github.com/scolladon/sfdx-git-delta/commit/d49f16199b454d2ca4dd7f20fc718ef18e0616f2))

### 5.11.4 (2023-02-01)


### Bug Fixes

* binary file copy ([#440](https://github.com/scolladon/sfdx-git-delta/issues/440)) ([b0e363a](https://github.com/scolladon/sfdx-git-delta/commit/b0e363a2bdcdb438ea651def621bd4cf03ac1782))

### 5.11.3 (2023-01-30)


### Bug Fixes

* windows path separator with git ([#436](https://github.com/scolladon/sfdx-git-delta/issues/436)) ([b760a7e](https://github.com/scolladon/sfdx-git-delta/commit/b760a7ee0381777bdd7d422d1df7f3b291cab9d2))

### 5.11.2 (2023-01-26)


### Bug Fixes

* relative `repo` and `source` parameters ([#433](https://github.com/scolladon/sfdx-git-delta/issues/433)) ([7e5409d](https://github.com/scolladon/sfdx-git-delta/commit/7e5409d94598b68a743dddd0a86d759ac31f0bde))

### 5.11.1 (2023-01-24)


### Bug Fixes

* generate incremental (`-d`) with source (`-s`) parameter ([#432](https://github.com/scolladon/sfdx-git-delta/issues/432)) ([24da138](https://github.com/scolladon/sfdx-git-delta/commit/24da1380638181ed8efcfdc8031698b53427ddcb))

## 5.11.0 (2023-01-23)


### Features

* add RelationshipGraphDefinition metadata for v55 and v56 ([#428](https://github.com/scolladon/sfdx-git-delta/issues/428)) ([de4ac84](https://github.com/scolladon/sfdx-git-delta/commit/de4ac846df690cb2d306b6508311ed7f548caf1c))

### 5.10.2 (2023-01-19)


### Bug Fixes

* experience metadata meta file suffix ([#423](https://github.com/scolladon/sfdx-git-delta/issues/423)) ([b18e388](https://github.com/scolladon/sfdx-git-delta/commit/b18e388ce4616c0e934b4c8c45bbc8d008bb94b2)), closes [#397](https://github.com/scolladon/sfdx-git-delta/issues/397)

### 5.10.1 (2023-01-17)


### Bug Fixes

* readDir git based implementation ([#419](https://github.com/scolladon/sfdx-git-delta/issues/419)) ([187cbf4](https://github.com/scolladon/sfdx-git-delta/commit/187cbf449bf46c095ca7826a0c14420449e4e4ec))

## 5.10.0 (2022-12-16)


### Features

* add flow action and knowledge publish inFile Workflow metadata ([#401](https://github.com/scolladon/sfdx-git-delta/issues/401)) ([24a32f0](https://github.com/scolladon/sfdx-git-delta/commit/24a32f01bc59b02ed7b8de051a15eb3252575c94))

## 5.9.0 (2022-12-13)


### Features

* add digital experience metadata ([#397](https://github.com/scolladon/sfdx-git-delta/issues/397)) ([71c0a02](https://github.com/scolladon/sfdx-git-delta/commit/71c0a0267e555f2139c06b1f4a74ac555fdd5a6d))

## 5.8.0 (2022-11-12)


### Features

* add `ExternalCredentials` metadata and `v56` api version ([#390](https://github.com/scolladon/sfdx-git-delta/issues/390)) ([5136b7a](https://github.com/scolladon/sfdx-git-delta/commit/5136b7a2481db2f3dfd612ecfdd6920576a4480a))

### 5.7.1 (2022-11-10)


### Bug Fixes

* ignore destructive with ignore when possible ([#388](https://github.com/scolladon/sfdx-git-delta/issues/388)) ([9c1ad91](https://github.com/scolladon/sfdx-git-delta/commit/9c1ad919eac078abf7ab2b002500ebb42d45295e))

## 5.7.0 (2022-11-04)


### Features

* improve parameters usage description ([#382](https://github.com/scolladon/sfdx-git-delta/issues/382)) ([deeb5d1](https://github.com/scolladon/sfdx-git-delta/commit/deeb5d18843a534bba5501e1c10b2143b4f0b0df))

## 5.6.0 (2022-10-24)


### Features

* new default api version definition algorithm ([#372](https://github.com/scolladon/sfdx-git-delta/issues/372)) ([e58d63a](https://github.com/scolladon/sfdx-git-delta/commit/e58d63a1d704b1b379cf30985d881cbc5fa51b5b))

### 5.5.1 (2022-10-10)

## 5.5.0 (2022-09-21)


### Features

* enable git diff on submodules ([#353](https://github.com/scolladon/sfdx-git-delta/issues/353)) ([263e37d](https://github.com/scolladon/sfdx-git-delta/commit/263e37dbc3991eae3893b330fe9856ee6b4569e9))

### [5.4.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.4.1...v5.4.2) (2022-08-26)


### Bug Fixes

* handling xml parsing not returning array for one element ([#343](https://github.com/scolladon/sfdx-git-delta/issues/343)) ([c5abb9a](https://github.com/scolladon/sfdx-git-delta/commit/c5abb9af8d37d832ecc4eb2e8650c0b43020dfb6))

### [5.4.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.4.0...v5.4.1) (2022-08-26)


### Bug Fixes

* husky postinstall issue ([#336](https://github.com/scolladon/sfdx-git-delta/issues/336)) ([16b249b](https://github.com/scolladon/sfdx-git-delta/commit/16b249bed25a7b82a706f7c1cc6e8aaa4a4cf6b9))

## [5.4.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.3.1...v5.4.0) (2022-08-26)


### Features

* add big object index support ([#330](https://github.com/scolladon/sfdx-git-delta/issues/330)) ([2d2ce50](https://github.com/scolladon/sfdx-git-delta/commit/2d2ce50085188264c5b68b6972b2fc66f320d7ee))
* add customindex metadata ([#324](https://github.com/scolladon/sfdx-git-delta/issues/324)) ([2c7df3b](https://github.com/scolladon/sfdx-git-delta/commit/2c7df3bea5730625d713dae522b2ad51dc4a91b1))
* implement flow translation addition ([#322](https://github.com/scolladon/sfdx-git-delta/issues/322)) ([9a8c969](https://github.com/scolladon/sfdx-git-delta/commit/9a8c9697963a900243a701affc98b227ddacb9cf))
* support omnistudio metadata ([#333](https://github.com/scolladon/sfdx-git-delta/issues/333)) ([3fd1ee1](https://github.com/scolladon/sfdx-git-delta/commit/3fd1ee1a3a612a01687e30b0f0252d8c6af0a2ff))

### [5.3.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.3.0...v5.3.1) (2022-08-04)

## [5.3.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.2.0...v5.3.0) (2022-06-13)


### Features

* add batchCalcJobDefinitions metadata ([#312](https://github.com/scolladon/sfdx-git-delta/issues/312)) ([e770955](https://github.com/scolladon/sfdx-git-delta/commit/e770955d70fcc627d7f6488000cf7f45de4c51cb))
* add restriction rules metadata ([#309](https://github.com/scolladon/sfdx-git-delta/issues/309)) ([24a818d](https://github.com/scolladon/sfdx-git-delta/commit/24a818d954b4ea4506f9b488b0793acfbaa62516))
* introduce incremental deployment concept ([#306](https://github.com/scolladon/sfdx-git-delta/issues/306)) ([9392add](https://github.com/scolladon/sfdx-git-delta/commit/9392add66cea76d8da9e947d2c077dcdfebe5824))


### Bug Fixes

* format issue in the tsconfig ([#307](https://github.com/scolladon/sfdx-git-delta/issues/307)) ([f2ae7d2](https://github.com/scolladon/sfdx-git-delta/commit/f2ae7d2fa7d3b39b7c052d719bcb0b363e32b2b3))

## [5.2.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.1.2...v5.2.0) (2022-04-21)


### Features

* add github action linter ([#288](https://github.com/scolladon/sfdx-git-delta/issues/288)) ([9a038db](https://github.com/scolladon/sfdx-git-delta/commit/9a038db6fd7d22ab8b3ff6504018da75022272e6))
* prepare i18n ([#287](https://github.com/scolladon/sfdx-git-delta/issues/287)) ([001c07e](https://github.com/scolladon/sfdx-git-delta/commit/001c07e736584d34d75dc09005b3d701ddb33639))


### Bug Fixes

* fix typo ([#292](https://github.com/scolladon/sfdx-git-delta/issues/292)) ([0f35071](https://github.com/scolladon/sfdx-git-delta/commit/0f35071db77df9c3c6fa0390aaea69000b7e680a))
* link "Condition deployment" on TOC ([#291](https://github.com/scolladon/sfdx-git-delta/issues/291)) ([051c35a](https://github.com/scolladon/sfdx-git-delta/commit/051c35a927da3426cb51c0044b8497e229d7930a))
* wave meta file delta generation ([#293](https://github.com/scolladon/sfdx-git-delta/issues/293)) ([ceaff65](https://github.com/scolladon/sfdx-git-delta/commit/ceaff65033a7b77b8e7939f914e0d311533188e7))

### [5.1.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.1.1...v5.1.2) (2022-04-04)


### Bug Fixes

* territories metadata type handling ([#277](https://github.com/scolladon/sfdx-git-delta/issues/277)) ([37488e1](https://github.com/scolladon/sfdx-git-delta/commit/37488e1b5f3d14824491e5968b288185995a81b7))

### [5.1.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.1.0...v5.1.1) (2022-03-31)


### Bug Fixes

* allow 'tag' type git pointer ([#283](https://github.com/scolladon/sfdx-git-delta/issues/283)) ([183fb4f](https://github.com/scolladon/sfdx-git-delta/commit/183fb4f2c06bde43db58e63fb78bbd7a15be3015))

## [5.1.0](https://github.com/scolladon/sfdx-git-delta/compare/v5.0.7...v5.1.0) (2022-03-30)


### Features

* verify `--from` and `--to` parameters to be valid git pointer ([#248](https://github.com/scolladon/sfdx-git-delta/issues/248)) ([6c8accc](https://github.com/scolladon/sfdx-git-delta/commit/6c8accc8adfaaaf76c0ed298a14a3feb7de5ecd8))


### Bug Fixes

* use more robust comparison for package.xml generation ([#279](https://github.com/scolladon/sfdx-git-delta/issues/279)) ([f028375](https://github.com/scolladon/sfdx-git-delta/commit/f0283753fc0fbcfec7c242f40913515aea306466))

### [5.0.7](https://github.com/scolladon/sfdx-git-delta/compare/v5.0.6...v5.0.7) (2022-03-29)


### Bug Fixes

* improve markdown files spelling ([#266](https://github.com/scolladon/sfdx-git-delta/issues/266)) ([02bf943](https://github.com/scolladon/sfdx-git-delta/commit/02bf943f36c45733b0bf20dbed2c045ac1107e61))
* parseLine array result destructure selection ([#281](https://github.com/scolladon/sfdx-git-delta/issues/281)) ([5a4ee7c](https://github.com/scolladon/sfdx-git-delta/commit/5a4ee7c34592720cca2f39b2716b2e92c0325634))

### [5.0.6](https://github.com/scolladon/sfdx-git-delta/compare/v5.0.5...v5.0.6) (2022-03-24)


### Bug Fixes

* document file copy when metafile is modified ([#276](https://github.com/scolladon/sfdx-git-delta/issues/276)) ([30f972e](https://github.com/scolladon/sfdx-git-delta/commit/30f972ed1ee69eb4442e238f7bf209facd6244ef))

### [5.0.5](https://github.com/scolladon/sfdx-git-delta/compare/v5.0.4...v5.0.5) (2022-03-23)


### Bug Fixes

* xml header displayed twice for inFile delta generated ([#274](https://github.com/scolladon/sfdx-git-delta/issues/274)) ([bf1d278](https://github.com/scolladon/sfdx-git-delta/commit/bf1d27895cd2cdbc4a66dcae73a62d3bd67c9391))

### [5.0.4](https://github.com/scolladon/sfdx-git-delta/compare/v5.0.3...v5.0.4) (2022-03-22)


### Bug Fixes

* binary filtering for git diff --numstat parsing and document meta type file regression ([#271](https://github.com/scolladon/sfdx-git-delta/issues/271)) ([91c582c](https://github.com/scolladon/sfdx-git-delta/commit/91c582ce4a0f822b8a513558aceb856ecc8b7656))

### [5.0.3](https://github.com/scolladon/sfdx-git-delta/compare/v5.0.2...v5.0.3) (2022-03-18)


### Bug Fixes

* ignore white space parameter `--ignore-whitespace, -W` ([#267](https://github.com/scolladon/sfdx-git-delta/issues/267)) ([d9f560e](https://github.com/scolladon/sfdx-git-delta/commit/d9f560eb1af28b749c08af4018dd626fe4720222))

### [5.0.2](https://github.com/scolladon/sfdx-git-delta/compare/v5.0.1...v5.0.2) (2022-03-16)

### [5.0.1](https://github.com/scolladon/sfdx-git-delta/compare/v5.0.0...v5.0.1) (2022-03-16)


### Bug Fixes

* path resolution for master detail fields ([#264](https://github.com/scolladon/sfdx-git-delta/issues/264)) ([5aa12c1](https://github.com/scolladon/sfdx-git-delta/commit/5aa12c1573a79aadb3495083d217d0cbb28e24d3))

## [5.0.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.12.1...v5.0.0) (2022-03-11)


### ⚠ BREAKING CHANGES

* sgd single node executable is not shipped anymore

### Features

* decommission sgd ([#221](https://github.com/scolladon/sfdx-git-delta/issues/221)) ([ecd146f](https://github.com/scolladon/sfdx-git-delta/commit/ecd146f0e6480f68bbf08362e3a535c7f0fe24ba))


### Bug Fixes

* pull request CI base commit ([#253](https://github.com/scolladon/sfdx-git-delta/issues/253)) ([163ee52](https://github.com/scolladon/sfdx-git-delta/commit/163ee5245ce79bbcb44323bfb249b7437d88c51c))

### [4.12.1](https://github.com/scolladon/sfdx-git-delta/compare/v4.12.0...v4.12.1) (2022-01-05)


### Bug Fixes

* spawn buffer size ([#236](https://github.com/scolladon/sfdx-git-delta/issues/236)) ([9944c43](https://github.com/scolladon/sfdx-git-delta/commit/9944c43a470c53fd3796e8d9f79f55a205695f2b))

## [4.12.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.11.0...v4.12.0) (2021-12-17)


### Features

* add WaveComponent ([#220](https://github.com/scolladon/sfdx-git-delta/issues/220)) ([bcacdaa](https://github.com/scolladon/sfdx-git-delta/commit/bcacdaaa2c65675b9afbe5e8c51886528fa43c5e))


### Bug Fixes

* implement new metadata handling for Bot ([#226](https://github.com/scolladon/sfdx-git-delta/issues/226)) ([cd8267e](https://github.com/scolladon/sfdx-git-delta/commit/cd8267e4d83219aab2746b808968b6c4c8186f5b))

## [4.11.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.10.0...v4.11.0) (2021-11-24)


### Features

* add support for defining an --include file ([#210](https://github.com/scolladon/sfdx-git-delta/issues/210)) ([a1f2738](https://github.com/scolladon/sfdx-git-delta/commit/a1f273806c91f9d8c12f8aeabc44dd5b02247736))

## [4.10.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.9.1...v4.10.0) (2021-11-15)


### Features

* add CODEOWNERS and branch protection ([#204](https://github.com/scolladon/sfdx-git-delta/issues/204)) ([07ce5d6](https://github.com/scolladon/sfdx-git-delta/commit/07ce5d67a35c2028d00fabb4500c0f2dc0a71774))
* add PlatformEventSubscriberConfig support for APIs 51 and above ([#203](https://github.com/scolladon/sfdx-git-delta/issues/203)) ([0a7a59e](https://github.com/scolladon/sfdx-git-delta/commit/0a7a59e1ddf55d1db017ac51307d6a582edb1f54))

### [4.9.1](https://github.com/scolladon/sfdx-git-delta/compare/v4.9.0...v4.9.1) (2021-10-13)


### Bug Fixes

* issue when filtering same file name for different metadata ([#196](https://github.com/scolladon/sfdx-git-delta/issues/196)) ([ca7488b](https://github.com/scolladon/sfdx-git-delta/commit/ca7488b2a4c566dec3094b9f37300ba72ccfb0e8))

## [4.9.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.8.1...v4.9.0) (2021-09-10)


### Features

* permissive git diff parameter ([#185](https://github.com/scolladon/sfdx-git-delta/issues/185)) ([6d57783](https://github.com/scolladon/sfdx-git-delta/commit/6d57783e9adb8a879f553718c862e76ccb1124b3))

### [4.8.1](https://github.com/scolladon/sfdx-git-delta/compare/v4.8.0...v4.8.1) (2021-08-04)


### Bug Fixes

* issue with inResource meta file not copied for corner cases ([#179](https://github.com/scolladon/sfdx-git-delta/issues/179)) ([909eba3](https://github.com/scolladon/sfdx-git-delta/commit/909eba3cdd685e98de435b115e1779f3a839ad6b))

## [4.8.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.7.2...v4.8.0) (2021-08-04)


### Features

* delta analysis scoped by source parameter ([#174](https://github.com/scolladon/sfdx-git-delta/issues/174)) ([62f0cf2](https://github.com/scolladon/sfdx-git-delta/commit/62f0cf2609dbbf036cece11cf0304083edede01d))


### Bug Fixes

* inResource file identification ([#178](https://github.com/scolladon/sfdx-git-delta/issues/178)) ([dda6327](https://github.com/scolladon/sfdx-git-delta/commit/dda63278aa9ca796d5ed2a1d36f17d08f1cc0a22))
* truncated xml values ([#177](https://github.com/scolladon/sfdx-git-delta/issues/177)) ([d0f99b8](https://github.com/scolladon/sfdx-git-delta/commit/d0f99b823dea9d6b43377e2974c28df797e65c22))

### [4.7.2](https://github.com/scolladon/sfdx-git-delta/compare/v4.7.1...v4.7.2) (2021-07-29)


### Bug Fixes

* wrong type detection in subfolders ([#172](https://github.com/scolladon/sfdx-git-delta/issues/172)) ([c722481](https://github.com/scolladon/sfdx-git-delta/commit/c7224818702e1b0ea72d9c7fdeb2cdb77f7f10ea))

### [4.7.1](https://github.com/scolladon/sfdx-git-delta/compare/v4.7.0...v4.7.1) (2021-07-09)


### Bug Fixes

* -d usage with -t different than HEAD ([#159](https://github.com/scolladon/sfdx-git-delta/issues/159)) ([1a5ead0](https://github.com/scolladon/sfdx-git-delta/commit/1a5ead07a12bcc52ac3a4fdf5a4a5140e05b21c2))

## [4.7.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.6.1...v4.7.0) (2021-07-06)


### Features

* add MLDomain metadata ([#157](https://github.com/scolladon/sfdx-git-delta/issues/157)) ([98af61d](https://github.com/scolladon/sfdx-git-delta/commit/98af61d2096584d5ae75618d0c677aa8aa7349e9))


### Bug Fixes

* git context to not exceed spawn sync buffer for very large inFile metadata ([#161](https://github.com/scolladon/sfdx-git-delta/issues/161)) ([21a31f8](https://github.com/scolladon/sfdx-git-delta/commit/21a31f8aecd33720623a6214e06a7d028946c418))
* handle xml parsing issues gracefully ([#158](https://github.com/scolladon/sfdx-git-delta/issues/158)) ([0fa4a49](https://github.com/scolladon/sfdx-git-delta/commit/0fa4a49388c4d65bb5e8ce7156674e1fb5b8b021))

### [4.6.1](https://github.com/scolladon/sfdx-git-delta/compare/v4.6.0...v4.6.1) (2021-06-24)


### Bug Fixes

* issue with path separator conversion in xml file and path portability ([#153](https://github.com/scolladon/sfdx-git-delta/issues/153)) ([549addf](https://github.com/scolladon/sfdx-git-delta/commit/549addf0357f4b6e6f77000210c06ed2d5fb9748))

## [4.6.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.5.0...v4.6.0) (2021-06-14)


### Features

* add configuration for Bot metadata ([#148](https://github.com/scolladon/sfdx-git-delta/issues/148)) ([fa60587](https://github.com/scolladon/sfdx-git-delta/commit/fa60587b327fdf26d65a4680f1647ddf0486de9f))
* upgrade api version to v52 ([#151](https://github.com/scolladon/sfdx-git-delta/issues/151)) ([d0c5d68](https://github.com/scolladon/sfdx-git-delta/commit/d0c5d681ec5ae7c01085721adcc8c6f0c6520b58))

## [4.5.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.4.0...v4.5.0) (2021-04-27)


### Features

* add api version 51 ([#137](https://github.com/scolladon/sfdx-git-delta/issues/137)) ([1d4fc25](https://github.com/scolladon/sfdx-git-delta/commit/1d4fc2535bae0e9b5eb2c7ecc164c64c565e2fdc))


### Bug Fixes

* document extension handling ([#136](https://github.com/scolladon/sfdx-git-delta/issues/136)) ([fea248c](https://github.com/scolladon/sfdx-git-delta/commit/fea248cb583f3ee5c3a4aeea9772a568f3e4dcaa))

## 4.4.0 (2021-04-20)


### Features

* filter deletion for case insensitive file renaming ([#133](https://github.com/scolladon/sfdx-git-delta/issues/133)) ([d8c8fbf](https://github.com/scolladon/sfdx-git-delta/commit/d8c8fbf6d279559547add2bceb38d8a799959493))

### [4.3.2](https://github.com/scolladon/sfdx-git-delta/compare/v4.3.1...v4.3.2) (2021-04-19)


### Bug Fixes

* use "/" for package member separator ([#128](https://github.com/scolladon/sfdx-git-delta/issues/128)) ([b75445a](https://github.com/scolladon/sfdx-git-delta/commit/b75445a1a1fc1707cb8e69bac36b121a9741fd75))

### [4.3.1](https://github.com/scolladon/sfdx-git-delta/compare/v4.3.0...v4.3.1) (2021-04-05)


### Bug Fixes

* silent SfdxCommand compilation issue ([#121](https://github.com/scolladon/sfdx-git-delta/issues/121)) ([d3af15a](https://github.com/scolladon/sfdx-git-delta/commit/d3af15ad509681d4209bebd22e19a8f8b38dd34d))

## [4.3.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.2.3...v4.3.0) (2021-04-04)

### Features

- **ci:** add automated release ([#116](https://github.com/scolladon/sfdx-git-delta/issues/116)) ([7da4195](https://github.com/scolladon/sfdx-git-delta/commit/7da4195672e43efbc2e578caf784e9f393a4bc07))
- **ci:** add CodeCove ([#115](https://github.com/scolladon/sfdx-git-delta/issues/115)) ([f86ff26](https://github.com/scolladon/sfdx-git-delta/commit/f86ff26183bc2730d0e30db13088d82a42834b34))
- **feat:** add --ignore-destructive parameter ([#112](https://github.com/scolladon/sfdx-git-delta/issues/112)) ([4a934b0](https://github.com/scolladon/sfdx-git-delta/commit/4a934b0d4e632469825ef4431b01947924d98480))

### Bug Fixes

- ignore reference the right files ([3082176](https://github.com/scolladon/sfdx-git-delta/commit/3082176d7540d3263dd8e5f9d94e9e96a3ce6c50))
- Custom Label Addition package.xml generation ([#114](https://github.com/scolladon/sfdx-git-delta/issues/114)) ([1447b5c](https://github.com/scolladon/sfdx-git-delta/commit/1447b5c8f968c576752a4eea63d1ac32ca881b5d))
- Make sure destructiveChanges.xml does not contains package.xml element ([#113](https://github.com/scolladon/sfdx-git-delta/issues/113)) ([9729e2f](https://github.com/scolladon/sfdx-git-delta/commit/9729e2f092ab21082f2bea151cde3701856b2477))

## [4.3.0](https://github.com/scolladon/sfdx-git-delta/compare/v4.2.3...v4.3.0) (2021-04-04)

### Features

- **ci:** add automated release ([#116](https://github.com/scolladon/sfdx-git-delta/issues/116)) ([7da4195](https://github.com/scolladon/sfdx-git-delta/commit/7da4195672e43efbc2e578caf784e9f393a4bc07))

### Bug Fixes

- ignore reference the right files ([3082176](https://github.com/scolladon/sfdx-git-delta/commit/3082176d7540d3263dd8e5f9d94e9e96a3ce6c50))

# Changelog

Move to the sfdx plugin architecture!
`sfdx plugins:install sfdx-git-delta`
`sgd` command line is still supported

## Added

- sfdx sgd:source:delta command via sfdx plugin
- v50.0 API

## Changed

- -V parameter of `sgd` command is handled by `sfdx plugins` command
- Migrate from npm to yarn command line for development tooling
- Migrate from travis-ci to gh-actions
- -r parameter default value is now '.' instead of 'repo'
