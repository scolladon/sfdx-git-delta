window.BENCHMARK_DATA = {
  "lastUpdate": 1797420239786,
  "repoUrl": "https://github.com/scolladon/sfdx-git-delta",
  "entries": {
    "Runtime Benchmark": [
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c96c1d3cf623114a9a58b228eb62a1564f95630f",
          "message": "chore(perf): comprehensive Vitest bench infrastructure (#1267)",
          "timestamp": "2026-04-02T16:40:00+02:00",
          "tree_id": "fc1eb0081e5825cbed89228bf246aa4def265534",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/c96c1d3cf623114a9a58b228eb62a1564f95630f"
        },
        "date": 1775140954797,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 2988,
            "range": "±2.03%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 516,
            "range": "±2.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 127,
            "range": "±5.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 5096,
            "range": "±2.01%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 43992,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 43641,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 23613,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 7090,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 6978,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 3792,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 1721,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 1619,
            "range": "±1.33%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 926,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 15078,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1077910,
            "range": "±0.92%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 3658,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 200225,
            "range": "±0.75%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 996,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 42358,
            "range": "±0.75%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07f6f4b647998f863f452797b2ae2ec853b0f6ac",
          "message": "fix(perf): replace XML parser with flexible-xml-parser for ~2.5x speedup (#1272)",
          "timestamp": "2026-04-11T00:23:14+02:00",
          "tree_id": "a9e901ed236bdb249fcaab1c0ed3cc1c62013359",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/07f6f4b647998f863f452797b2ae2ec853b0f6ac"
        },
        "date": 1775859945165,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 2687,
            "range": "±2.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 456,
            "range": "±3.95%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 143,
            "range": "±3.52%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 5440,
            "range": "±1.54%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 45223,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 44365,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 23925,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 7263,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 7092,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 3849,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 1759,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 1748,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 938,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 15007,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1114652,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 3648,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 198921,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 986,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 43101,
            "range": "±0.60%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2b7830eb91b60069ea31cabb7fee9b25b80c45b",
          "message": "ci(perf): post same-runner perf comparison as PR comment (#1275)",
          "timestamp": "2026-04-12T17:07:12+02:00",
          "tree_id": "3845daf835dd70859fe5752b0c4b81c280e275d4",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/e2b7830eb91b60069ea31cabb7fee9b25b80c45b"
        },
        "date": 1776006594367,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 2765,
            "range": "±2.09%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 412,
            "range": "±4.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 140,
            "range": "±3.66%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 5344,
            "range": "±1.51%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 43220,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 42924,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 23360,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 7073,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 6860,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 3685,
            "range": "±1.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 1712,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 1668,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 911,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 14866,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1089432,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 3747,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 203401,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 950,
            "range": "±1.89%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 44611,
            "range": "±0.38%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9c52b16f10b012016d13e2d474fdaa17b3cb7e6b",
          "message": "fix: code quality, performance, security, test and CI issues (#1277)",
          "timestamp": "2026-04-18T13:29:43+02:00",
          "tree_id": "a1b7fbb5ea6b27b15208f6e64bb07cd05bdb58a7",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/9c52b16f10b012016d13e2d474fdaa17b3cb7e6b"
        },
        "date": 1776511962999,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 2929,
            "range": "±2.90%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 458,
            "range": "±3.09%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 126,
            "range": "±4.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 4910,
            "range": "±1.63%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 36483,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 41968,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 23621,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 6801,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 6680,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 3857,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 1671,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 1635,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 937,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 14571,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1068027,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 3611,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 203137,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 977,
            "range": "±0.98%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 45128,
            "range": "±0.58%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1151114b74c4dfa94db3472dec4f08391acb0d6",
          "message": "feat(metadata): bump @salesforce/source-deploy-retrieve from 12.32.8 to 12.32.9 (#1279)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-22T08:23:13+02:00",
          "tree_id": "b13866dda04a942886551c635a0fca6314f76dad",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/f1151114b74c4dfa94db3472dec4f08391acb0d6"
        },
        "date": 1776839148679,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3694,
            "range": "±1.92%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 565,
            "range": "±2.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 139,
            "range": "±4.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 5743,
            "range": "±1.63%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 47124,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 45664,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 24943,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 7549,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 7184,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 4000,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 1818,
            "range": "±1.00%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 1780,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 964,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 15050,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1095076,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 3593,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 210072,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 947,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 48707,
            "range": "±0.46%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "830c0faa6167e1e01bb90ab4a55816d5e09d6765",
          "message": "feat(metadata): bump @salesforce/source-deploy-retrieve from 12.32.9 to 12.34.0 (#1282)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-23T08:23:21+02:00",
          "tree_id": "2014fdc2e5a6ce435ac9daed304f64c103ec9401",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/830c0faa6167e1e01bb90ab4a55816d5e09d6765"
        },
        "date": 1776925578481,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3439,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 528,
            "range": "±2.55%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 149,
            "range": "±1.55%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 5108,
            "range": "±1.43%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 43896,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 43478,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 24402,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 7070,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 6943,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 3920,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 1724,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 1699,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 931,
            "range": "±1.67%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 14606,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1136293,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 3686,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 206994,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 996,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 45311,
            "range": "±0.39%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01f741311bf0eecee7dc6ce5b178e686dd8a28ba",
          "message": "feat: --changes-manifest for review-centric change-kind output (#1281)\n\nCo-authored-by: Stefanvdk <10604623+Stefanvdk@users.noreply.github.com>nv",
          "timestamp": "2026-04-23T09:21:14+02:00",
          "tree_id": "08f7109cd86acc229141426a1a4cf98c4408558f",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/01f741311bf0eecee7dc6ce5b178e686dd8a28ba"
        },
        "date": 1776929036212,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3776,
            "range": "±1.91%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 576,
            "range": "±2.15%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 157,
            "range": "±1.87%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 5706,
            "range": "±1.57%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 45854,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 45943,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 23615,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 7391,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 7258,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 3846,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 1805,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 1782,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 917,
            "range": "±1.02%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 16211,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 677739,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 3953,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 109754,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1053,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 27905,
            "range": "±0.47%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df3c8330076517fa1fdc9f73e60ce1ac54867ab2",
          "message": "feat(pipeline): streaming I/O end-to-end + txml + lookup caches (#1284)",
          "timestamp": "2026-04-27T20:42:55+02:00",
          "tree_id": "0e74cf12bddeeee4bbc000bb4104137843e1e870",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/df3c8330076517fa1fdc9f73e60ce1ac54867ab2"
        },
        "date": 1777316405188,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3811,
            "range": "±2.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 680,
            "range": "±2.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 163,
            "range": "±3.15%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 5168,
            "range": "±2.05%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3226535,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3318696,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 53521,
            "range": "±0.86%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 390340,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 427985,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 8712,
            "range": "±0.87%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 78023,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 77414,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2049,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21486,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 628052,
            "range": "±0.93%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7079,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 105241,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2090,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25394,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 17446,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16264,
            "range": "±0.87%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16542,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1183,
            "range": "±0.99%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1140,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1136,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 100,
            "range": "±3.18%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 115,
            "range": "±1.67%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 105,
            "range": "±7.21%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 17839,
            "range": "±1.47%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1366,
            "range": "±1.51%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 125,
            "range": "±1.61%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8860d7510756f187eb3c43152cd18471aba6a8e",
          "message": "feat(metadata): bump @salesforce/source-deploy-retrieve from 12.34.5 to 12.35.0 (#1288)\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-29T08:23:22+02:00",
          "tree_id": "d18e8791e34ff36dbf73fcef031df389949849af",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/b8860d7510756f187eb3c43152cd18471aba6a8e"
        },
        "date": 1777443981085,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3428,
            "range": "±2.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 614,
            "range": "±2.73%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 161,
            "range": "±2.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 5064,
            "range": "±1.68%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3611204,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3652323,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 54055,
            "range": "±0.88%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 380211,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 384371,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 8705,
            "range": "±0.99%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 71336,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 71957,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2030,
            "range": "±1.09%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 19770,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 696826,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6283,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 107038,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1822,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25788,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 15834,
            "range": "±0.93%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 15478,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 15774,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1180,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1097,
            "range": "±0.99%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1110,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 104,
            "range": "±2.82%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 109,
            "range": "±2.12%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 107,
            "range": "±3.47%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 17913,
            "range": "±1.91%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1342,
            "range": "±2.36%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 127,
            "range": "±5.43%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10d7aa069d162fc51ce166c85f314165484f9f54",
          "message": "chore(ci): describe new SDR metadata in dependabot auto-merge title (#1290)",
          "timestamp": "2026-04-29T10:54:42+02:00",
          "tree_id": "09b2560fb9a89b78ba8d62f8864e28ecd633858a",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/10d7aa069d162fc51ce166c85f314165484f9f54"
        },
        "date": 1777453061159,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3404,
            "range": "±2.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 639,
            "range": "±2.12%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 143,
            "range": "±5.70%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 4742,
            "range": "±1.73%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3487537,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3459941,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 51657,
            "range": "±0.91%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 378280,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 377724,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 8663,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 70089,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 70788,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2015,
            "range": "±0.95%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 20047,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 660556,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6358,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 111547,
            "range": "±0.73%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1729,
            "range": "±1.15%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25430,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 16521,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16080,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16364,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1176,
            "range": "±1.54%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1125,
            "range": "±1.20%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1148,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 105,
            "range": "±3.73%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 114,
            "range": "±1.58%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 113,
            "range": "±2.39%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 18342,
            "range": "±1.98%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1563,
            "range": "±1.44%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 141,
            "range": "±1.72%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "380a8e00ad7823701a550933fcc91edbbd481f30",
          "message": "fix(metadata): emit parent container in package.xml when generateDelta is off (#1298)",
          "timestamp": "2026-05-07T12:29:46+02:00",
          "tree_id": "6062c6381cb47d91ee2ab37abc505f1cf609d57b",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/380a8e00ad7823701a550933fcc91edbbd481f30"
        },
        "date": 1778149994513,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4023,
            "range": "±2.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 670,
            "range": "±2.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 163,
            "range": "±3.38%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 5471,
            "range": "±1.76%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3367604,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3336689,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 58581,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 386092,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 387660,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9463,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 75884,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 76082,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2224,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21659,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 667212,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6836,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 112775,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1979,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 27743,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19272,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17851,
            "range": "±0.73%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 18116,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1340,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1257,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1268,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 112,
            "range": "±3.02%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 117,
            "range": "±7.57%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 113,
            "range": "±8.29%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 20859,
            "range": "±1.17%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1579,
            "range": "±1.22%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 136,
            "range": "±3.92%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ab697f412cab4d55f94b47a2d3e0b572ce29fda",
          "message": "chore(test): kill killable mutants and document equivalents (87.92% → 99.83%) (#1300)",
          "timestamp": "2026-05-07T16:27:22+02:00",
          "tree_id": "445d32ff21aae3b625e360eb39cc2ddcfb85b64e",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/2ab697f412cab4d55f94b47a2d3e0b572ce29fda"
        },
        "date": 1778164233207,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3532,
            "range": "±1.77%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 654,
            "range": "±1.68%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 167,
            "range": "±1.76%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 4881,
            "range": "±1.40%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3534509,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3525138,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 58307,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 383916,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 384338,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9259,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 70349,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 69943,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2175,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 20857,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 678980,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6532,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 110025,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1870,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 26469,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 17768,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16064,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16521,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1215,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1143,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1146,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 109,
            "range": "±2.77%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 114,
            "range": "±1.12%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 113,
            "range": "±3.00%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 19972,
            "range": "±1.40%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1676,
            "range": "±1.13%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 153,
            "range": "±1.43%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46ada9060d46f2d6ac216da24597f39a4d6cf604",
          "message": "chore(ci): approve dependabot PR via REST API and track Node LTS (#1303)",
          "timestamp": "2026-05-12T12:05:20+02:00",
          "tree_id": "a4cd33806136d5f14e6b9779b78f26147e90b61f",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/46ada9060d46f2d6ac216da24597f39a4d6cf604"
        },
        "date": 1778580494947,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4335,
            "range": "±2.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 897,
            "range": "±6.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 236,
            "range": "±3.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 9369,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 4620752,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4683480,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 75723,
            "range": "±4.52%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 551835,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 551250,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 12543,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 108734,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 108866,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2937,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 29426,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 895981,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 9343,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 136260,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2837,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 33167,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 26123,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 22612,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 23688,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1684,
            "range": "±1.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1683,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1696,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 163,
            "range": "±4.24%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 169,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 174,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 28541,
            "range": "±1.09%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2008,
            "range": "±2.84%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 197,
            "range": "±6.08%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef64856d32536f53ff7b75ec7746d87a2755512d",
          "message": "fix(metadata): emit page-scoped DigitalExperience members (#1305)",
          "timestamp": "2026-05-15T11:38:21+02:00",
          "tree_id": "418523b363b7ca93f89e015acec1d81f909ae381",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/ef64856d32536f53ff7b75ec7746d87a2755512d"
        },
        "date": 1778838088729,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3729,
            "range": "±2.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 703,
            "range": "±6.85%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 207,
            "range": "±1.88%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6721,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 4086375,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4082683,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 54401,
            "range": "±5.73%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 452508,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 453939,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 8087,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 82980,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 82839,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1913,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22123,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 647838,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6590,
            "range": "±2.09%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 100806,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2039,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24017,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19214,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17251,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17592,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1314,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1249,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1244,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 121,
            "range": "±3.07%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 126,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 126,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 20935,
            "range": "±1.51%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1559,
            "range": "±0.94%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 144,
            "range": "±4.08%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ecf95d535bc649b2f136044834974d29b254a2d0",
          "message": "refactor: drop async dependency in favor of in-house concurrency primitives (#1309)",
          "timestamp": "2026-05-25T17:37:41+02:00",
          "tree_id": "f6775328cff9bec90283a64c968616c4ce892e85",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/ecf95d535bc649b2f136044834974d29b254a2d0"
        },
        "date": 1779723643763,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3289,
            "range": "±3.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 594,
            "range": "±8.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 199,
            "range": "±3.19%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7071,
            "range": "±1.17%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3790016,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3854452,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 60321,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 370000,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 431545,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9674,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 85326,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 85797,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2290,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 23443,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 687310,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7145,
            "range": "±2.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 104992,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2272,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25343,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 20171,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17949,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 18408,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1372,
            "range": "±1.02%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1287,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1289,
            "range": "±0.87%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 99,
            "range": "±6.24%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 132,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 128,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21299,
            "range": "±1.51%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1629,
            "range": "±2.30%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 124,
            "range": "±8.89%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8d40836a8a1d896def926bec6af055064ffc45fe",
          "message": "refactor: drop simple-git dependency in favor of in-house spawn-based helper (#1310)",
          "timestamp": "2026-05-25T18:17:13+02:00",
          "tree_id": "ad92f76318912762d86664e2b0d4f7611e348e8d",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/8d40836a8a1d896def926bec6af055064ffc45fe"
        },
        "date": 1779726003960,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3487,
            "range": "±2.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 729,
            "range": "±6.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 210,
            "range": "±1.88%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7178,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3494336,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3501170,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 61153,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 459647,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 460712,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9889,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 72804,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 78871,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2321,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 23092,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 673401,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6792,
            "range": "±2.01%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 100809,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2121,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25018,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19108,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16970,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17084,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1303,
            "range": "±0.72%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1194,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1202,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 120,
            "range": "±4.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 121,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 123,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21805,
            "range": "±1.40%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1682,
            "range": "±1.86%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 159,
            "range": "±6.22%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2acb86b4df1ca9932be9b14683ea404bc6c30ee9",
          "message": "refactor: drop fs-extra in favor of node:fs/promises wrapper (#1311)",
          "timestamp": "2026-05-25T18:49:04+02:00",
          "tree_id": "7e4b76f982a0629e6e8252722b7830f711f90f28",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/2acb86b4df1ca9932be9b14683ea404bc6c30ee9"
        },
        "date": 1779727911083,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3664,
            "range": "±2.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 735,
            "range": "±6.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 209,
            "range": "±2.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7612,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3764214,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3738964,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 62542,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 426347,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 425861,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 10030,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 84933,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 84778,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2376,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 23528,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 685062,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7267,
            "range": "±2.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 105274,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2346,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25543,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 20649,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 18309,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 18525,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1421,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1334,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1336,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 123,
            "range": "±5.66%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 135,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 134,
            "range": "±1.05%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21336,
            "range": "±1.56%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1630,
            "range": "±2.35%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 151,
            "range": "±8.03%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2fda15de790ab8b2a29474a66f9bc51c67c8a00f",
          "message": "refactor: replace fast-equals with in-house deepEqualJson (#1312)",
          "timestamp": "2026-05-25T19:28:03+02:00",
          "tree_id": "ff2580ba1fa1e87314a020ea1146e906a828aa58",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/2fda15de790ab8b2a29474a66f9bc51c67c8a00f"
        },
        "date": 1779730237122,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3451114,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3579495,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 444880,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 934389,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 41428,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 722783,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16063040,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3618,
            "range": "±2.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 705,
            "range": "±7.69%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 209,
            "range": "±2.61%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7061,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 4304103,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4842113,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 59114,
            "range": "±4.79%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 480137,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 477191,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 10071,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 80235,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 78966,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2351,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22580,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 666416,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6734,
            "range": "±2.08%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 98732,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2112,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24592,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19112,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16937,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17253,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1297,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1213,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1213,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 113,
            "range": "±4.68%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 123,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 123,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21284,
            "range": "±1.54%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1671,
            "range": "±2.02%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 162,
            "range": "±5.97%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53c010528baf7b538706f9ed7c1473fd254757d6",
          "message": "build: drop tslib by inlining TS helpers (importHelpers: false) (#1313)",
          "timestamp": "2026-05-25T21:17:21+02:00",
          "tree_id": "5bca0e4ef0f250c063acc251e269e733483c08e8",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/53c010528baf7b538706f9ed7c1473fd254757d6"
        },
        "date": 1779736804520,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3518492,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3522301,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 455271,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 961880,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43699,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 705273,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15911344,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3508,
            "range": "±2.50%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 713,
            "range": "±6.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 186,
            "range": "±3.67%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6634,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3597164,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3589608,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 60389,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 448593,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 454826,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9650,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 76940,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 77248,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2256,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22458,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 681505,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6630,
            "range": "±2.16%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 102722,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2093,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25016,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19533,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17398,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17747,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1242,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1228,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1226,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 119,
            "range": "±4.52%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 126,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 124,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 22177,
            "range": "±1.45%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1683,
            "range": "±1.93%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 163,
            "range": "±6.28%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c174875b570fa5789409432f2a8c497cf7cc256",
          "message": "fix(deps): pin direct dependencies to exact versions (#1314)",
          "timestamp": "2026-05-25T21:30:42+02:00",
          "tree_id": "b56668b0c6c948134688db669571855c367f6a3d",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/5c174875b570fa5789409432f2a8c497cf7cc256"
        },
        "date": 1779737610106,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3450774,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3624151,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 450497,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 961746,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44681,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 686228,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16065858,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3410,
            "range": "±2.73%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 685,
            "range": "±6.67%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 203,
            "range": "±2.52%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6674,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 4158562,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4215745,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 59867,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 465053,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 456702,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9471,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 80198,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 80262,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2211,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22201,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 676174,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6457,
            "range": "±2.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 101843,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2053,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 23530,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19086,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16484,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16868,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1246,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1170,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1181,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 111,
            "range": "±4.86%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 118,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 108,
            "range": "±4.98%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21572,
            "range": "±1.51%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1708,
            "range": "±1.92%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 155,
            "range": "±6.75%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e787d0616ee26e398ce3147fbdce39432d3ed1b",
          "message": "fix: degrade gracefully when latest API version lookup is unreachable (#1318)",
          "timestamp": "2026-05-29T00:41:53+02:00",
          "tree_id": "33d19a2a142961badcadc3157f57ce750e7b8645",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/9e787d0616ee26e398ce3147fbdce39432d3ed1b"
        },
        "date": 1780008305830,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3607011,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3677030,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 433310,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 904726,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44527,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 827491,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15779630,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4112,
            "range": "±2.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 713,
            "range": "±15.10%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 216,
            "range": "±2.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6755,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3491282,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3589321,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 56839,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 463861,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 461495,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9260,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 83460,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 83055,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2192,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22019,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 641304,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6690,
            "range": "±2.02%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 101472,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2105,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 23102,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19300,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17088,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17682,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1338,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1232,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1229,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 123,
            "range": "±3.07%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 124,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 124,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21031,
            "range": "±1.60%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1580,
            "range": "±1.46%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 150,
            "range": "±4.43%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e41f345c2d38045109082da6beccd4789a2d6076",
          "message": "fix: detect changes in nested content-container folders (StaticResource, bundles) (#1322)\n\nStop metadata directory resolution at types that own their nested paths (inFolder types and content-container adapters: bundle/digitalExperience/mixedContent), so a nested content folder colliding with a metadata directoryName (e.g. an icons/ folder inside a StaticResource) no longer hides the change.\n\ncloses #1322",
          "timestamp": "2026-06-04T22:59:35+02:00",
          "tree_id": "c491a3dfca061bffa5a9ab9f50fa990c0d4292cb",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/e41f345c2d38045109082da6beccd4789a2d6076"
        },
        "date": 1780606960766,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3575954,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3697980,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 464361,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 980821,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 42087,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 615170,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15665998,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3220,
            "range": "±2.95%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 683,
            "range": "±8.94%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 205,
            "range": "±2.19%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7559,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3987991,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4025819,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 60427,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 420758,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 420174,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9128,
            "range": "±5.57%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 84607,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 84704,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2287,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 23017,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 680076,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7014,
            "range": "±2.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 109222,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2276,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25589,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 20937,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 18715,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 18241,
            "range": "±1.02%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1425,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1349,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1362,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 130,
            "range": "±4.80%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 137,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 137,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 20786,
            "range": "±1.77%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1579,
            "range": "±2.42%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 152,
            "range": "±7.41%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2244016f958ce9be10e89ebd2996fb50ba2d51e",
          "message": "fix(deps): remove all unnecessary overrides and improve knip config (#1329)",
          "timestamp": "2026-06-15T18:38:16+02:00",
          "tree_id": "11318cc0b7e26f9781721ac1ccfa19056e7c9837",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/e2244016f958ce9be10e89ebd2996fb50ba2d51e"
        },
        "date": 1781541693449,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3435953,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3571777,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 454627,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 988553,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 42168,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 603134,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15562837,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3711,
            "range": "±2.67%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 743,
            "range": "±6.57%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 211,
            "range": "±2.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7575,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3589083,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3738019,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 60834,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 440642,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 441635,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9669,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 84817,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 84850,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2310,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 23031,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 679082,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7017,
            "range": "±2.06%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 104331,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2239,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25742,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 20765,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 19105,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 19448,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1421,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1353,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1348,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 128,
            "range": "±4.72%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 137,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 135,
            "range": "±1.58%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21283,
            "range": "±1.53%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1699,
            "range": "±2.17%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 155,
            "range": "±7.74%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "24dd5222d3e6dab66cc832efd7cfea252a4a4f72",
          "message": "feat(metadata): refresh SDR registry to 12.36.3\n\nBumps @salesforce/source-deploy-retrieve from 12.36.2 to 12.36.3.",
          "timestamp": "2026-06-17T11:45:31+02:00",
          "tree_id": "86cf1ee0ffa192b61ffd2445029dc4e4ea78a8b8",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/24dd5222d3e6dab66cc832efd7cfea252a4a4f72"
        },
        "date": 1781689720635,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3583421,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3668886,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 465518,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 980799,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 42148,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 614075,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15398952,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3713,
            "range": "±2.72%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 733,
            "range": "±6.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 191,
            "range": "±3.68%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7575,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3963510,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4046364,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 60978,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 434455,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 435397,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9730,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 80642,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 80778,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2258,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22739,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 696572,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7073,
            "range": "±2.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103161,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2240,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25312,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 20933,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 18888,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 19261,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1425,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1294,
            "range": "±1.20%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1356,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 123,
            "range": "±6.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 132,
            "range": "±2.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 135,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21440,
            "range": "±1.48%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1682,
            "range": "±2.21%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 157,
            "range": "±7.53%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8eebeb2108c3ee0cdd2cb7b0d56bd0806303d921",
          "message": "fix: escape XML entities in generated manifest member names (#1332)",
          "timestamp": "2026-06-17T11:49:04+02:00",
          "tree_id": "165c696626b11ebc970c6a83d9020238b2006abc",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/8eebeb2108c3ee0cdd2cb7b0d56bd0806303d921"
        },
        "date": 1781689948683,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3356789,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3579619,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 462800,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 966276,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43832,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 690265,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16078950,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3516,
            "range": "±2.89%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 696,
            "range": "±6.80%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 208,
            "range": "±2.37%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6883,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 4112589,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4138495,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 54640,
            "range": "±5.16%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 459365,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 459292,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9128,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 81113,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 80917,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2142,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22381,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 649137,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6489,
            "range": "±2.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 101368,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2094,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 23289,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19083,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16976,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17343,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1299,
            "range": "±1.07%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1222,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1219,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 113,
            "range": "±4.73%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 123,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 123,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 20247,
            "range": "±1.30%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1593,
            "range": "±2.73%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 150,
            "range": "±6.97%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fff83dd78daf35ea87019f56f2dc31e5d6e568d1",
          "message": "fix: resolve nested Wave (and virtual content-container) files dropped from package.xml (#1335)",
          "timestamp": "2026-06-17T12:06:53+02:00",
          "tree_id": "a99c114ac585c08236e572bc995356bf95e0bffe",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/fff83dd78daf35ea87019f56f2dc31e5d6e568d1"
        },
        "date": 1781691007460,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 4361357,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 4681668,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 588540,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1249838,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 53244,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 699829,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 20516212,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4745,
            "range": "±2.68%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 963,
            "range": "±6.10%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 264,
            "range": "±2.49%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 9540,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 5069831,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 5053660,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 67809,
            "range": "±4.65%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 583618,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 584681,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 12725,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 106952,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 107100,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2912,
            "range": "±0.85%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 28779,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 813480,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 9146,
            "range": "±2.66%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 128275,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2963,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 32422,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 25885,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 24308,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 24778,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1853,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1750,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1752,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 166,
            "range": "±3.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 173,
            "range": "±1.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 173,
            "range": "±1.24%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 27609,
            "range": "±1.27%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2022,
            "range": "±1.93%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 197,
            "range": "±6.49%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4a87d2f2da3e6412a9b12843491d437b9aabf04d",
          "message": "fix: copy objectTranslation parent file when only field translation changes (#1343)\n\nCo-authored-by: vishantshah-mavens <83766643+vishantshah-mavens@users.noreply.github.com>",
          "timestamp": "2026-06-26T11:06:23+02:00",
          "tree_id": "2c52dba9704af65879fc9ee86d12519ac47d539e",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/4a87d2f2da3e6412a9b12843491d437b9aabf04d"
        },
        "date": 1782464978203,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3474207,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3615724,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 469279,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 954791,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43641,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 705042,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15925483,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3630,
            "range": "±2.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 729,
            "range": "±6.03%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 209,
            "range": "±2.17%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6988,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 4085176,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4146534,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 56948,
            "range": "±4.75%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 441263,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 440149,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9886,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 77541,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 77060,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2297,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22034,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 688728,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6277,
            "range": "±3.12%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 100422,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2069,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 23793,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19137,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17045,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17455,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1297,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1218,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1224,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 119,
            "range": "±4.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 124,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 124,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21302,
            "range": "±1.34%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1679,
            "range": "±1.96%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 166,
            "range": "±6.25%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51e0f9ddad86564213e0047a04c1201c6e8e6ace",
          "message": "feat(metadata): support IdpConfiguration\n\nBumps @salesforce/source-deploy-retrieve from 12.36.7 to 12.36.9.\n\n### New types\n\n- IdpConfiguration",
          "timestamp": "2026-06-30T08:23:19+02:00",
          "tree_id": "64e735d42b1ec876dd14cc891dda69d3e9780040",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/51e0f9ddad86564213e0047a04c1201c6e8e6ace"
        },
        "date": 1782800812403,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3412372,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3688842,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 469112,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 980095,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 45301,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 691985,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15722815,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3393,
            "range": "±2.83%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 691,
            "range": "±9.74%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 207,
            "range": "±2.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6495,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3514251,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3505501,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 57625,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 443279,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 444437,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9568,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 81476,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 81588,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2275,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21448,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 639105,
            "range": "±1.50%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6999,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 97501,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2046,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 22914,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19263,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17128,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17186,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1314,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1211,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1192,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 120,
            "range": "±4.04%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 123,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 122,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21995,
            "range": "±1.11%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1573,
            "range": "±2.57%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 161,
            "range": "±8.06%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01c409bcbaf045a4ac56f91f6918cf90a8b0b174",
          "message": "feat(metadata): support UiWidgetBundle\n\nBumps @salesforce/source-deploy-retrieve from 12.36.9 to 12.37.0.\n\n### New types\n\n- UiWidgetBundle",
          "timestamp": "2026-07-02T08:23:07+02:00",
          "tree_id": "4143c8386629631be2be913b2cc274e3f3ed63de",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/01c409bcbaf045a4ac56f91f6918cf90a8b0b174"
        },
        "date": 1782973564737,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3504928,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3430067,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 473156,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 983825,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43801,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 712370,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16170719,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3337,
            "range": "±3.03%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 687,
            "range": "±15.07%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 209,
            "range": "±2.14%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6666,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 4298262,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4216842,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 60565,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 439379,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 412451,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9568,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 80602,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 80888,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2255,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22155,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 636313,
            "range": "±1.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6976,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 99316,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2021,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 23575,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19788,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16934,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17350,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1329,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1213,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1214,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 122,
            "range": "±4.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 123,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 123,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21331,
            "range": "±1.46%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1656,
            "range": "±1.93%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 160,
            "range": "±6.18%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce8ed4ac3360420c5d65f39dd8925f0c7db86463",
          "message": "build!: support node 22/24/26, lint dependency engines, upgrade deps (#1354)",
          "timestamp": "2026-07-10T09:47:48+02:00",
          "tree_id": "a943016310462a39209704a1d7c3deb8840d946f",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/ce8ed4ac3360420c5d65f39dd8925f0c7db86463"
        },
        "date": 1783669852473,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3515477,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3628571,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 474327,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 975250,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43732,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 681459,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15839519,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3388,
            "range": "±2.93%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 730,
            "range": "±2.97%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 195,
            "range": "±3.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6653,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3692221,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3766167,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 56306,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 459572,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 472232,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9150,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 79611,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 78015,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2133,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22113,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 663295,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6785,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 100882,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2059,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 23541,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18968,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16903,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16875,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1305,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1211,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1206,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 113,
            "range": "±5.18%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 122,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 120,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21828,
            "range": "±1.60%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1621,
            "range": "±2.14%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 150,
            "range": "±6.34%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c29716076ff829809ac46176b495f5b8b0675cf0",
          "message": "fix(metadata): ship full content folder for page-scoped DigitalExperience (#1357)",
          "timestamp": "2026-07-13T15:26:58+02:00",
          "tree_id": "ec159f07fdebd8853e4e165eac02b401a170b7ee",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/c29716076ff829809ac46176b495f5b8b0675cf0"
        },
        "date": 1783949423878,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3460032,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3641062,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 467463,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 904510,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 37756,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 706273,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15799506,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3464,
            "range": "±2.62%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 712,
            "range": "±7.08%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 205,
            "range": "±2.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6926,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3393744,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3366800,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 60805,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 446805,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 446562,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9616,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 79880,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 79495,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2238,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21961,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 614195,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6689,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 98308,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2051,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24798,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18762,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17065,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17290,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1301,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1214,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1207,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 117,
            "range": "±5.56%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 124,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 122,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 22636,
            "range": "±1.45%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1719,
            "range": "±1.91%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 162,
            "range": "±6.25%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "65cef14709bcdae1e19f25eb15b885d875beaedb",
          "message": "fix: restore npm publish after npm 12 removed the shrinkwrap command (#1358)",
          "timestamp": "2026-07-13T16:10:25+02:00",
          "tree_id": "3a268ecb16594bed4d92f5370d63d127474f89c8",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/65cef14709bcdae1e19f25eb15b885d875beaedb"
        },
        "date": 1783951990169,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3524704,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3402269,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 468211,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 967024,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43929,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 723412,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16060339,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3506,
            "range": "±2.55%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 767,
            "range": "±2.54%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 209,
            "range": "±1.72%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6577,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 4130835,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4190984,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 61958,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 459230,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 393646,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9262,
            "range": "±4.59%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 80834,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 81295,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2303,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22340,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 693037,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6891,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 101782,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2069,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24089,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19752,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16624,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16934,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1257,
            "range": "±0.94%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1187,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1187,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 117,
            "range": "±3.86%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 120,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 119,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 22435,
            "range": "±1.40%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1768,
            "range": "±1.94%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 164,
            "range": "±6.29%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7da20c9acaedd83a614a3991e2084e93d2b8304a",
          "message": "fix: stop packaging in-file containers with no surviving change (#1363)",
          "timestamp": "2026-07-28T14:39:23+02:00",
          "tree_id": "365ab14a2eaba9e24516a6df9f5c884e35d52a4b",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/7da20c9acaedd83a614a3991e2084e93d2b8304a"
        },
        "date": 1785242566318,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3488549,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3567665,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 470394,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 979968,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43764,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 709098,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15677599,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3409,
            "range": "±2.58%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 691,
            "range": "±6.80%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 203,
            "range": "±2.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6548,
            "range": "±1.96%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3730452,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3844181,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 57534,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 432422,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 431067,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9182,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 79172,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 79543,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2180,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21834,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 714821,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6740,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 100367,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2032,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 23723,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18542,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16450,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16772,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1276,
            "range": "±0.72%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1192,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1029,
            "range": "±2.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 108,
            "range": "±6.69%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 121,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 119,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21443,
            "range": "±1.49%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1656,
            "range": "±1.92%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 155,
            "range": "±6.18%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af1a7f5c2cdf5d106a486c858dd3d73ed0a4ac9b",
          "message": "feat: replace subprocess git backend with in-process tsgit engine (#1367)",
          "timestamp": "2026-08-01T14:51:40+02:00",
          "tree_id": "cad5a86e15c2f91fc5f907c3a2b23ac6562c412f",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/af1a7f5c2cdf5d106a486c858dd3d73ed0a4ac9b"
        },
        "date": 1785588935046,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3448821,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3705596,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 465422,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 976510,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43008,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 716897,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15930626,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 586,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 373,
            "range": "±2.12%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 27495,
            "range": "±2.15%",
            "unit": "ops/sec"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 66,
            "range": "±7.75%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3439,
            "range": "±2.66%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 702,
            "range": "±6.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 200,
            "range": "±2.43%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6792,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3867533,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3626099,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 60821,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 424415,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 430571,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9534,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 79544,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 79256,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2274,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22215,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 692157,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6525,
            "range": "±2.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103496,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2049,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24671,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18846,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16680,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16689,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1321,
            "range": "±1.14%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1193,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1205,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 116,
            "range": "±4.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 121,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 121,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 19944,
            "range": "±3.37%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1738,
            "range": "±1.97%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 158,
            "range": "±6.62%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4080b6286318e091a8a65e385562be23793606ed",
          "message": "ci: split build into quality and os×node platform matrix (#1368)",
          "timestamp": "2026-08-01T17:01:38+02:00",
          "tree_id": "5f27970a4cca65db71ae92c9388e66e56302fbc2",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/4080b6286318e091a8a65e385562be23793606ed"
        },
        "date": 1785596713373,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3448821,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3705596,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 465422,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 976510,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43008,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 716897,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15930626,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 586,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 373,
            "range": "±2.12%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 27495,
            "range": "±2.15%",
            "unit": "ops/sec"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 66,
            "range": "±7.75%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3439,
            "range": "±2.66%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 702,
            "range": "±6.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 200,
            "range": "±2.43%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6792,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3867533,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3626099,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 60821,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 424415,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 430571,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9534,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 79544,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 79256,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2274,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22215,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 692157,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6525,
            "range": "±2.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103496,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2049,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24671,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18846,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16680,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16689,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1321,
            "range": "±1.14%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1193,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1205,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 116,
            "range": "±4.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 121,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 121,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 19944,
            "range": "±3.37%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1738,
            "range": "±1.97%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 158,
            "range": "±6.62%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "781866bfa8923be5abcac42508196a3f801ed4c1",
          "message": "build: reinstall dependencies only when package-lock.json changes (#1369)",
          "timestamp": "2026-08-01T19:53:12+02:00",
          "tree_id": "6b99a2715fab0890e50ad57ffa8fcc136a3be31b",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/781866bfa8923be5abcac42508196a3f801ed4c1"
        },
        "date": 1785613348570,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3437083,
            "range": "±1.39%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3608851,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 468861,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 981701,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44346,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 726989,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16165825,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 576,
            "range": "±1.91%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 348,
            "range": "±2.31%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 27533,
            "range": "±2.34%",
            "unit": "ops/sec"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 64,
            "range": "±10.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3423,
            "range": "±2.73%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 711,
            "range": "±6.15%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 205,
            "range": "±2.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6072,
            "range": "±0.94%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3945883,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3941221,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 54093,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 447871,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 448573,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 7781,
            "range": "±4.33%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 81632,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 81745,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2015,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22350,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 647957,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6540,
            "range": "±1.99%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103253,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2045,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24138,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18938,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16676,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17095,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1313,
            "range": "±1.04%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1199,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1203,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 121,
            "range": "±4.09%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 122,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 117,
            "range": "±2.79%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 22611,
            "range": "±1.41%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1738,
            "range": "±1.99%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 163,
            "range": "±6.41%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c26aa677e35604a7b07598834e6c1d1313bef51",
          "message": "build(github-actions): bump checkout, codecov, artifact, fetch-metadata, release-please\n\nSupersedes #1350, #1349, #1293, #1292, #1291.\n\n- actions/checkout v6 -> v7\n- codecov/codecov-action v6 -> v7\n- actions/upload-artifact v6 -> v7\n- dependabot/fetch-metadata v2 -> v3\n- googleapis/release-please-action v4 -> v5",
          "timestamp": "2026-08-01T21:58:15+02:00",
          "tree_id": "a4a9222f3274a2db79b643f5efffc73183bc23e1",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/5c26aa677e35604a7b07598834e6c1d1313bef51"
        },
        "date": 1785614510884,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3437083,
            "range": "±1.39%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3608851,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 468861,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 981701,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44346,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 726989,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16165825,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 576,
            "range": "±1.91%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 348,
            "range": "±2.31%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 27533,
            "range": "±2.34%",
            "unit": "ops/sec"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 64,
            "range": "±10.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3423,
            "range": "±2.73%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 711,
            "range": "±6.15%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 205,
            "range": "±2.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6072,
            "range": "±0.94%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3945883,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3941221,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 54093,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 447871,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 448573,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 7781,
            "range": "±4.33%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 81632,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 81745,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2015,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22350,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 647957,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6540,
            "range": "±1.99%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103253,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2045,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24138,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18938,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16676,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17095,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1313,
            "range": "±1.04%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1199,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1203,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 121,
            "range": "±4.09%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 122,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 117,
            "range": "±2.79%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 22611,
            "range": "±1.41%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1738,
            "range": "±1.99%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 163,
            "range": "±6.41%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c0f4db8bb2d8a449aeaef3c6bf3ed76de399bbb",
          "message": "refactor: make metadata handlers pure (#1372)",
          "timestamp": "2026-08-05T14:46:23+02:00",
          "tree_id": "0ccd5589bc44f4c41641ed3773334b9c48bad95f",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/0c0f4db8bb2d8a449aeaef3c6bf3ed76de399bbb"
        },
        "date": 1785934254445,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3227122,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3709014,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 458146,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 990065,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43722,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 673101,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16220470,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 612,
            "range": "±1.80%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 363,
            "range": "±2.80%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 27577,
            "range": "±2.09%",
            "unit": "ops/sec"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 67,
            "range": "±8.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3436,
            "range": "±2.60%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 717,
            "range": "±6.91%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 212,
            "range": "±2.00%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7064,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3965462,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3971980,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 57223,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 443276,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 442177,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 8584,
            "range": "±5.19%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 80044,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 79638,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2154,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 19131,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 704829,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 5744,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103640,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1839,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24688,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19008,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16797,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17236,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1284,
            "range": "±0.98%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1225,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1232,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 119,
            "range": "±4.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 123,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 124,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 20550,
            "range": "±3.43%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1784,
            "range": "±1.87%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 166,
            "range": "±6.54%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9db1e1a22770469544ff1f7aebc459cff81fca03",
          "message": "feat(source-dir): validate pathspecs, restore literal scoping and warn on unmatched scopes (#1373)\n\nRestores literal path scoping for --source-dir, which stopped being a git pathspec in v7.1.0 and silently produced empty manifests for a trailing slash, a ./ prefix or a glob.\n\n--source-dir is now a validated, canonical, literal-paths-only contract: wildcards, pathspec magic, absolute paths, .. segments, the empty string and bare / are rejected at config validation before any git object is read. An understood-but-unmatched scope now warns instead of going quiet, and a root scope unions rather than narrowing.\n\nAlso splits the grep surface so concrete repository paths are matched literally and never compiled as patterns, fixing a silent wrong-deployment bug where an object folder containing [ made a Master-Detail field fail to pull in its parent object.\n\ncloses #1371",
          "timestamp": "2026-08-05T15:35:50+02:00",
          "tree_id": "1a83ff42e505be1e9b438094a4c2b00d605221d0",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/9db1e1a22770469544ff1f7aebc459cff81fca03"
        },
        "date": 1785937203587,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3546062,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3718890,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 451789,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 981842,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 42037,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 566202,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15484000,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 711,
            "range": "±1.69%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 401,
            "range": "±2.13%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 24553,
            "range": "±2.41%",
            "unit": "ops/sec"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 76,
            "range": "±9.95%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3552,
            "range": "±2.60%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 711,
            "range": "±14.66%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 215,
            "range": "±1.94%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7516,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3671474,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3719021,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 62898,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 442522,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 440729,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9904,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 82247,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 81986,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2303,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 23192,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 691001,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7122,
            "range": "±2.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 111660,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2264,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 26682,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 20389,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 18422,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 18778,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1366,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1309,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1321,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 128,
            "range": "±4.18%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 133,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 132,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 21737,
            "range": "±1.56%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1693,
            "range": "±2.36%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 156,
            "range": "±7.49%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e82815cab78fed4f37de5aa6a789a6963b976933",
          "message": "build: publish PR previews to pkg.pr.new, drop the shrinkwrap, group and pin dependencies (#1375)",
          "timestamp": "2026-08-06T15:19:26+02:00",
          "tree_id": "9bb23fbf5e9bf6ef68531f10a715e400f35f7190",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/e82815cab78fed4f37de5aa6a789a6963b976933"
        },
        "date": 1786022626064,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 4422506,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 4650686,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 569537,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1236495,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 53745,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 678850,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 20078562,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 950,
            "range": "±1.66%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 508,
            "range": "±2.37%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 31653,
            "range": "±1.92%",
            "unit": "ops/sec"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 94,
            "range": "±10.97%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4740,
            "range": "±2.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 976,
            "range": "±5.94%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 271,
            "range": "±2.48%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 9563,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 4362911,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 4383824,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 75545,
            "range": "±4.73%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 554263,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 556102,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 12683,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 108168,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 108613,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2984,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 29791,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 903860,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 9611,
            "range": "±1.88%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 140995,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2946,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 33520,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 25307,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 24088,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 24512,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1822,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1761,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1762,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 171,
            "range": "±3.09%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 175,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 177,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 27573,
            "range": "±1.31%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2121,
            "range": "±1.96%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 177,
            "range": "±6.74%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e71ba57e0b8859b45da14bfcc3d2bc13975def9",
          "message": "feat: add --merge-base flag for common-ancestor diffs (#1383)\n\nCo-authored-by: Matt Carvin <90224411+mcarvin8@users.noreply.github.com>",
          "timestamp": "2026-08-17T18:24:25+02:00",
          "tree_id": "b0ecb687bc58e2a073a85f6a0424ad2df7e2da8d",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/8e71ba57e0b8859b45da14bfcc3d2bc13975def9"
        },
        "date": 1786984184333,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3479319,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3571061,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 458886,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 973319,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 41995,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 620506,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 15963544,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 914,
            "range": "±1.64%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 425,
            "range": "±2.32%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 24313,
            "range": "±2.01%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 94,
            "range": "±8.93%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3726,
            "range": "±1.70%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 872,
            "range": "±1.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 228,
            "range": "±0.96%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7828,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 2862820,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 2831711,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 59266,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 442873,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 447177,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9924,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 80625,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 75625,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2250,
            "range": "±0.99%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 23627,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 733101,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7068,
            "range": "±2.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 109038,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2328,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 26684,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 20859,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 18476,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 18889,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1317,
            "range": "±1.68%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1180,
            "range": "±1.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1300,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 131,
            "range": "±4.84%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 130,
            "range": "±1.85%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 132,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 22070,
            "range": "±1.54%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1719,
            "range": "±2.20%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 163,
            "range": "±7.38%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27d9825a80153f778cb3408e21484ce1e34235d1",
          "message": "feat(git-adapter): support reftable and sha256 repositories (#1394)",
          "timestamp": "2026-08-24T15:24:15+02:00",
          "tree_id": "dfdbb4b735d5cbc3555d68a744acce43215aa01f",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/27d9825a80153f778cb3408e21484ce1e34235d1"
        },
        "date": 1787578565987,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3596271,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3538020,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 457135,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 961867,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44318,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 712548,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16159180,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 598,
            "range": "±4.56%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 309,
            "range": "±2.95%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 25854,
            "range": "±2.05%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 67,
            "range": "±10.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3214,
            "range": "±3.09%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 804,
            "range": "±1.60%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 216,
            "range": "±1.02%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6951,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3189223,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3186462,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 57389,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 365543,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 349169,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 9164,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 65387,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 65844,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2138,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22266,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 698321,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6697,
            "range": "±2.08%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103934,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2081,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25401,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18881,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16314,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16456,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1265,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1173,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1178,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 115,
            "range": "±4.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 119,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 118,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 18760,
            "range": "±3.28%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1700,
            "range": "±1.98%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 163,
            "range": "±6.44%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e71963ca79f6a7856a65fe2ba42b6f417af5c28",
          "message": "build: repair registry sync under typescript 7 and guard it in CI",
          "timestamp": "2026-08-30T10:13:10+02:00",
          "tree_id": "1a2267cdfc8b614ceaefb6f92cbadfca40f53ac7",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/7e71963ca79f6a7856a65fe2ba42b6f417af5c28"
        },
        "date": 1788077843513,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 3450093,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3580286,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 470600,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 918679,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44720,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 698161,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16066243,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 564,
            "range": "±6.66%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 309,
            "range": "±2.42%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 24430,
            "range": "±1.95%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 72,
            "range": "±7.57%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3364,
            "range": "±2.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 760,
            "range": "±7.14%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 220,
            "range": "±1.71%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7023,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 3372107,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 3416298,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 61671,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 478548,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 476645,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 10027,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 82726,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 82787,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 2339,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21536,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 713604,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6601,
            "range": "±1.68%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103209,
            "range": "±2.08%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2080,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25381,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18763,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16711,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17256,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1293,
            "range": "±0.92%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1226,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1222,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 122,
            "range": "±4.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 124,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 124,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 20539,
            "range": "±3.30%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1741,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 164,
            "range": "±6.03%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c00aeff82f1e69debeefd815433bcd1f19d4ce1",
          "message": "fix(metadata): key the cancellation index on component identity (#1414)",
          "timestamp": "2026-09-03T10:12:05+02:00",
          "tree_id": "ef29b8985ad2255a07a371eac565e98cbaedb92f",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/2c00aeff82f1e69debeefd815433bcd1f19d4ce1"
        },
        "date": 1788423455605,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 253,
            "range": "±1.99%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 222,
            "range": "±4.47%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 201,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 220,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 231,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 206,
            "range": "±1.91%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3972275,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3854461,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 466991,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 912141,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 47334,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 789386,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 16099567,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 802,
            "range": "±2.69%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 355,
            "range": "±2.33%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 25613,
            "range": "±3.77%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 98,
            "range": "±9.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4881,
            "range": "±2.87%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 973,
            "range": "±1.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 258,
            "range": "±1.14%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7026,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 953468,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 929394,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 50580,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 139385,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 139503,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 8015,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 30002,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 30296,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1930,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22901,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 730908,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7210,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 117157,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2245,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 26929,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 21532,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 19107,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 19380,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1415,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1383,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1388,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 121,
            "range": "±2.98%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 140,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 140,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 22850,
            "range": "±2.93%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1893,
            "range": "±1.58%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 160,
            "range": "±4.52%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d3b7f950d2079c6393f2563aee76e24a274f5ad",
          "message": "build(perf): migrate benchmarks to vitest 5 and upgrade the pins",
          "timestamp": "2026-09-04T16:23:47+02:00",
          "tree_id": "d0ac0e75facc6db1cfcd0cdb38df97fd5a47f6c5",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/5d3b7f950d2079c6393f2563aee76e24a274f5ad"
        },
        "date": 1788532182691,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 236,
            "range": "±1.46%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 154,
            "range": "±6.70%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 188,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 209,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 213,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 172,
            "range": "±4.22%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3678101,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3653982,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 470528,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 996297,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 45401,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 701078,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 20474185,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 636,
            "range": "±1.52%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 304,
            "range": "±1.43%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 26106,
            "range": "±1.46%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 68,
            "range": "±5.87%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3730,
            "range": "±1.12%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 825,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 213,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 24,
            "range": "±1.09%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±1.24%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6753,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 811642,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 808509,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 44911,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 117283,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 117686,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 7010,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 25066,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 24119,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1673,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21335,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 752554,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6568,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 107350,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1901,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25358,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19428,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17135,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17401,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1315,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1199,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1204,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 125,
            "range": "±1.05%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 121,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 121,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 23210,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1762,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 171,
            "range": "±0.85%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa374df4e4a84b64174d4c4d19ea3c8d2fb5500b",
          "message": "fix: build tree indexes in every mode so manifests do not depend on --generate-delta (#1426)",
          "timestamp": "2026-09-05T18:23:21+02:00",
          "tree_id": "dbedc626de281c6418eed4e80ed4540b5aa2841b",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/fa374df4e4a84b64174d4c4d19ea3c8d2fb5500b"
        },
        "date": 1788625772002,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 238,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 205,
            "range": "±1.77%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 188,
            "range": "±1.35%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 207,
            "range": "±1.11%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 216,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 194,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3362206,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3553545,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 440681,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 857065,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44081,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 784959,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 17759152,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 823,
            "range": "±1.41%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 364,
            "range": "±1.39%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 24962,
            "range": "±1.53%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 86,
            "range": "±6.80%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4431,
            "range": "±0.73%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 860,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 212,
            "range": "±2.49%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 25,
            "range": "±2.59%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6615,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 945753,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 960701,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 46869,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 126593,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 127880,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 7549,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 26859,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 27065,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1803,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21220,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 343507,
            "range": "±14.87%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7185,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 80697,
            "range": "±7.90%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2123,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 20752,
            "range": "±5.67%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 37,
            "range": "±5.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 7,
            "range": "±1.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19351,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16721,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16997,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1309,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1199,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1204,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 126,
            "range": "±1.00%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 122,
            "range": "±0.88%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 120,
            "range": "±1.65%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 19722,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1409,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 136,
            "range": "±2.12%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4605716d9562e3d5f78b1c290b99d3a9d2c7797c",
          "message": "fix: memoise the pending tree walk so concurrent callers share one flatten (#1428)",
          "timestamp": "2026-09-06T00:16:27+02:00",
          "tree_id": "29d3d9549b6dc97cbf43a78d652af0733ace96c8",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/4605716d9562e3d5f78b1c290b99d3a9d2c7797c"
        },
        "date": 1788646943394,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 218,
            "range": "±3.35%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 190,
            "range": "±4.42%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 190,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 213,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 217,
            "range": "±1.12%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 178,
            "range": "±3.96%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3707221,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3656214,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 473801,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 995154,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44038,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 730306,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 19921212,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 617,
            "range": "±1.31%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 307,
            "range": "±1.17%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 26868,
            "range": "±1.36%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 69,
            "range": "±6.01%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3807,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 824,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 211,
            "range": "±1.46%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 24,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±1.08%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6544,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 893034,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 894153,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 44336,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 122725,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 122813,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 6839,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 25910,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 26051,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1638,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21721,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 359823,
            "range": "±15.16%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6708,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 81214,
            "range": "±7.87%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1947,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 21616,
            "range": "±4.93%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 32,
            "range": "±3.90%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 6,
            "range": "±1.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18973,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17170,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17400,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1322,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1211,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1232,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 129,
            "range": "±0.96%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 122,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 124,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 23302,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1752,
            "range": "±0.88%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 173,
            "range": "±0.84%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43f100031f9afccc5a9f2b77d76c8a9edc11a8b8",
          "message": "fix: reject a --from/--to revision that does not resolve to a commit (#1429)",
          "timestamp": "2026-09-06T19:31:13+02:00",
          "tree_id": "cee61dc76213e7755b5aa634cf7416af5d0f0ce5",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/43f100031f9afccc5a9f2b77d76c8a9edc11a8b8"
        },
        "date": 1788716242077,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 236,
            "range": "±1.35%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 182,
            "range": "±4.51%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 187,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 205,
            "range": "±1.27%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 212,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 172,
            "range": "±3.92%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3628204,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3804177,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 469218,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 974136,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44677,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 723726,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 20359249,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-HEAD~20-and-HEAD",
            "value": 610,
            "range": "±1.36%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 336,
            "range": "±1.22%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 26567,
            "range": "±1.33%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 70,
            "range": "±5.98%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3781,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 809,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 204,
            "range": "±2.07%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 24,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±1.04%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6443,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 907228,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 900470,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 43025,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 117128,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 117909,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 6783,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 24869,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 25285,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1634,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21297,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 349533,
            "range": "±16.00%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6658,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 82112,
            "range": "±8.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1895,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 22181,
            "range": "±5.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 30,
            "range": "±4.01%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 6,
            "range": "±1.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19495,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16844,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16939,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1305,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1181,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1179,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 126,
            "range": "±0.97%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 120,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 119,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 23333,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1721,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 169,
            "range": "±0.85%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f52ac4df00b59a5e0845aae31eb95cf184e10de",
          "message": "chore: give the scope-verdict fixture its own budget and import vitest.shared with its extension (#1430)\n\nAdds an explicit 30s budget to the repoGitDiffScopeVerdict fixture beforeAll, matching the manifest-parity precedent, and appends the .ts extension to the ./vitest.shared import in all five vitest configs.",
          "timestamp": "2026-09-06T22:01:52+02:00",
          "tree_id": "34afd3861ff878653b550f08ac987a4a65c11856",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/0f52ac4df00b59a5e0845aae31eb95cf184e10de"
        },
        "date": 1788725265094,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 235,
            "range": "±1.93%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 182,
            "range": "±5.19%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 186,
            "range": "±0.95%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 212,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 218,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 176,
            "range": "±4.15%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3623502,
            "range": "±0.95%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3780033,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 471767,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 984024,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44366,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 732254,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 20091114,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-HEAD~20-and-HEAD",
            "value": 607,
            "range": "±1.46%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 340,
            "range": "±1.36%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 25002,
            "range": "±2.06%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 67,
            "range": "±7.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3713,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 808,
            "range": "±0.93%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 212,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 24,
            "range": "±1.86%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±1.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6151,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-small",
            "value": 906438,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-small",
            "value": 868009,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-small",
            "value": 45067,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 122784,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-medium",
            "value": 121118,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 6900,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-large",
            "value": 26676,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-has-large",
            "value": 26353,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1653,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 21451,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 697602,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 6768,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 104293,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1920,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24914,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 30,
            "range": "±5.12%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 6,
            "range": "±1.58%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19083,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16522,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16819,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1313,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1195,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1197,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 123,
            "range": "±1.74%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 120,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 120,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 23490,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1775,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 173,
            "range": "±0.93%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9184da8a024e266b2bc98774b26e2f391883362e",
          "message": "test: close the harness gaps that let checks report success without checking (#1432)",
          "timestamp": "2026-09-08T09:29:03+02:00",
          "tree_id": "e70c232aa6d540c70d313c69dc04ffef0066b0c7",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/9184da8a024e266b2bc98774b26e2f391883362e"
        },
        "date": 1788852880235,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 433,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 342,
            "range": "±3.41%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 342,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 382,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 390,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 312,
            "range": "±3.30%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 7056900,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 7362047,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 915951,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1942978,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 82863,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 1069127,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 28836890,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 411,
            "range": "±6.43%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 125,
            "range": "±4.87%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 98,
            "range": "±7.45%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 140,
            "range": "±5.94%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 7324,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1514,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 383,
            "range": "±0.90%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 41,
            "range": "±1.41%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 7,
            "range": "±1.67%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 12219,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 2039,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1213,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 249405,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 55115,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 40906,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 8767,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 9713,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2098,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 40104,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 570436,
            "range": "±13.91%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 13042,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 123262,
            "range": "±8.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3814,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 33101,
            "range": "±5.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 66,
            "range": "±6.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 13,
            "range": "±3.54%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 37974,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 32937,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 34473,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 2505,
            "range": "±0.92%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 2441,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 2447,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 236,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 240,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 243,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 44347,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 3243,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 299,
            "range": "±0.80%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1fa3ad199ca6d05e05d2e4eb1d813f322ac7e97a",
          "message": "chore: type-check tooling and the test tree, and split the perf workflow by write scope\n\nBrings tooling/ and __tests__/ into type-checks that can fail, extracts and pins the mutation score and scope helpers, removes inert ignore setup and pins the missing-file rejection, and splits the perf workflow so no job holds a write token while running pull-request code. No production src/ change.",
          "timestamp": "2026-09-09T00:09:06+02:00",
          "tree_id": "5306fe95f898170d6f2de78c74dc00b62011db79",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/1fa3ad199ca6d05e05d2e4eb1d813f322ac7e97a"
        },
        "date": 1788905732447,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 295,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 241,
            "range": "±3.86%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 240,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 269,
            "range": "±0.75%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 278,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 217,
            "range": "±4.43%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 4635889,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 4856898,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 591338,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1255972,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 53565,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 720124,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 22741357,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 269,
            "range": "±6.06%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 80,
            "range": "±6.46%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 67,
            "range": "±7.26%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 106,
            "range": "±3.16%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5390,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1095,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 279,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 32,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±2.06%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 9308,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1523,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 897,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 193815,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 41058,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 26112,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 6499,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 6092,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1546,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 28844,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 448331,
            "range": "±14.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 9534,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 104654,
            "range": "±8.00%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2802,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 28645,
            "range": "±5.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 50,
            "range": "±5.66%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 10,
            "range": "±1.73%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 27607,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 23333,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 24287,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1813,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1680,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1746,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 179,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 170,
            "range": "±0.87%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 172,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 30966,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2299,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 214,
            "range": "±0.64%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "28cc10459f12e801058c4496fd2581b7a4da2776",
          "message": "ci: stop caching benchmark results so the perf job always measures\n\ntest:perf declared both files and output, which is wireit's condition for caching, so CI restored perf-runtime.json/perf-memory.json instead of running the benchmarks — on a pull request both the baseline and the head side could be cache restores, making the comparison cross-machine while still labelled same-runner. Removing files leaves the script unfingerprinted so it always executes; output stays for cleaning, and build remains cached.",
          "timestamp": "2026-09-09T00:34:20+02:00",
          "tree_id": "1122e04679994f3d802b3bf0725a4984e208928a",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/28cc10459f12e801058c4496fd2581b7a4da2776"
        },
        "date": 1788907228871,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 297,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 230,
            "range": "±3.61%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 219,
            "range": "±0.88%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 255,
            "range": "±0.73%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 257,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 211,
            "range": "±3.70%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 4359687,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 4523424,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 507189,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1007717,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 51196,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 1087167,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 21930746,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 288,
            "range": "±4.12%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 77,
            "range": "±4.38%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 66,
            "range": "±4.77%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 95,
            "range": "±3.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5307,
            "range": "±3.09%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1042,
            "range": "±2.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 261,
            "range": "±3.50%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 31,
            "range": "±1.31%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±1.21%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 8327,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1553,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 941,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 173854,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 39600,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 27172,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 6196,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 6545,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1483,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 28015,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 404298,
            "range": "±13.00%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 8644,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 99578,
            "range": "±7.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2495,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24737,
            "range": "±5.09%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 46,
            "range": "±5.54%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 9,
            "range": "±1.64%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 24899,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 22436,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 22764,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1707,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1595,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1590,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 158,
            "range": "±1.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 156,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 156,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 29854,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2288,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 219,
            "range": "±0.91%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codefriar@users.noreply.github.com",
            "name": "Kevin Poorman",
            "username": "codefriar"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d008dab67ee400bfff7df987198e7d316b7846c3",
          "message": "fix(object-translation): resolve component name for flat objectTranslation layout (#1408)\n\nObjectTranslationHandler assumed a CustomObjectTranslation always lives in its own\nsub-folder under objectTranslations/. Two positional path expressions encoded that\nassumption and both misread the flat layout\n(objectTranslations/Account-en_US.objectTranslation-meta.xml), which SDR resolves to\nthe same component as the sub-folder form:\n\n- _getElementName() returned pathAfterType[0], the file's own base name when there is\n  no sub-folder, leaking \".objectTranslation-meta.xml\" into the package.xml member.\n- _getObjectTranslationPath() built the parent path from parts.at(-2), which reads the\n  type directory itself, so the file silently never reached the deployment package.\n\nThe override is removed (ResourceHandler already resolves both layouts) and the parent\npath is derived from the component name rather than a fixed path position.\n\nLayout-independence is now stated as the handler's invariant in DESIGN.md, and the flat\nspelling joins the cancellation-key generator group next to PermissionSet, so the\ngeneric identity harness covers it. That also corrects a residual recorded in #1414 as\nunfixable: the flat descriptor now agrees with its key instead of carrying the file\nextension.\n\nRegression introduced in #1198, first released in v6.32.0.\n\ncloses #1407\n\nFix authored by Kevin Poorman (@codefriar).",
          "timestamp": "2026-09-13T21:10:42+02:00",
          "tree_id": "8a3dcf5248b8bf796dd1f29564db3a779a182dfa",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/d008dab67ee400bfff7df987198e7d316b7846c3"
        },
        "date": 1789327038647,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 251,
            "range": "±0.90%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 226,
            "range": "±0.85%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 191,
            "range": "±0.72%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 213,
            "range": "±0.91%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 226,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 207,
            "range": "±0.75%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3702490,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3934228,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 446904,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 881734,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44994,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 764735,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 19689863,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 285,
            "range": "±5.93%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 73,
            "range": "±4.62%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 64,
            "range": "±4.90%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 86,
            "range": "±4.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5111,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 939,
            "range": "±0.99%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 247,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 26,
            "range": "±0.88%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 5,
            "range": "±1.20%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6664,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1355,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 773,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 156815,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 35336,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 20078,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 5534,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 4893,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1359,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22368,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 344534,
            "range": "±14.76%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7588,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 87331,
            "range": "±8.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2235,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 22351,
            "range": "±5.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 41,
            "range": "±6.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 9,
            "range": "±2.08%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 20400,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 18480,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 18672,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1362,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1342,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1331,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 125,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 134,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 134,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 26078,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1653,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 151,
            "range": "±0.95%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0f48606417a816e1c575d16854814b535d5e1da",
          "message": "fix(config): resolve the API version deterministically without network calls for pins",
          "timestamp": "2026-09-14T19:28:08+02:00",
          "tree_id": "71527bd387a50ee1539b83c181ee44775fd608a4",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/f0f48606417a816e1c575d16854814b535d5e1da"
        },
        "date": 1789407277514,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 236,
            "range": "±1.26%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 215,
            "range": "±1.20%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 193,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 219,
            "range": "±1.00%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 222,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 203,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3811674,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3966004,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 445154,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 872167,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 45501,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 749813,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 19242074,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 266,
            "range": "±4.05%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 64,
            "range": "±9.33%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 59,
            "range": "±6.65%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 82,
            "range": "±3.66%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5150,
            "range": "±0.87%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 941,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 246,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 27,
            "range": "±2.12%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 5,
            "range": "±1.21%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6481,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1334,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 755,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 148707,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 33241,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 23651,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 5399,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5680,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1315,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 22085,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 350742,
            "range": "±15.02%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 7515,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 84593,
            "range": "±8.72%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2218,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 22113,
            "range": "±6.04%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 40,
            "range": "±5.71%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 8,
            "range": "±1.89%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19913,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17574,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 18054,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1325,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1261,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1257,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 121,
            "range": "±0.98%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 127,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 127,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 20860,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1452,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 142,
            "range": "±1.69%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd65175f4dc8bd3a085996bb56e16e2fc5e69fcd",
          "message": "refactor: cap cognitive complexity at 15 and split the functions above it",
          "timestamp": "2026-09-14T22:52:29+02:00",
          "tree_id": "e67340400b68583fd04b36c6a94d2f27fb694c79",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/bd65175f4dc8bd3a085996bb56e16e2fc5e69fcd"
        },
        "date": 1789419521628,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 238,
            "range": "±0.97%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 189,
            "range": "±4.05%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 186,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 209,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 217,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 174,
            "range": "±4.28%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3697021,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3835772,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 461449,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 965925,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 42605,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 625090,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 19089328,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 235,
            "range": "±3.28%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 63,
            "range": "±6.79%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 55,
            "range": "±6.66%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 79,
            "range": "±5.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3740,
            "range": "±1.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 862,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 214,
            "range": "±2.30%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 25,
            "range": "±1.38%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 5,
            "range": "±1.07%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7643,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1193,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 701,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 152217,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 32098,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 23357,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 5063,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5651,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1223,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 24941,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 344976,
            "range": "±15.91%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 9191,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 84542,
            "range": "±8.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2864,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 22398,
            "range": "±5.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 42,
            "range": "±5.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 9,
            "range": "±1.85%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 21230,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 18612,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 18810,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1422,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1314,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1308,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 139,
            "range": "±0.86%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 134,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 132,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 23707,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1817,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 173,
            "range": "±0.60%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba52c1f0a44732558592d41776ae293dca958c3d",
          "message": "test: close the test, bench and annotation follow-ups from #1442",
          "timestamp": "2026-09-15T11:01:49+02:00",
          "tree_id": "0a7b4e430a8560ac290a266bdc5a2e6489e7acf8",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/ba52c1f0a44732558592d41776ae293dca958c3d"
        },
        "date": 1789463293742,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 325,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 271,
            "range": "±3.12%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 259,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 278,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 306,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 245,
            "range": "±3.33%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 4943277,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 5159837,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 557368,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1208327,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 55048,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 1200551,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 24907376,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 309,
            "range": "±5.27%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 84,
            "range": "±3.67%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 63,
            "range": "±8.25%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 87,
            "range": "±7.85%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 6735,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1197,
            "range": "±1.05%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 317,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 35,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±1.12%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 8720,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1586,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 952,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 180053,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 44202,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 24157,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7149,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5833,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1726,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 32457,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 495359,
            "range": "±11.06%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 11454,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 111437,
            "range": "±6.04%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3552,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 27677,
            "range": "±4.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 52,
            "range": "±5.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 11,
            "range": "±2.01%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 7,
            "range": "±2.52%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 6,
            "range": "±2.79%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 26563,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 23696,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 24006,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1808,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1667,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1672,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 176,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 168,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 169,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 31241,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2403,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 236,
            "range": "±0.79%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50ad641173e679b7acde15af93c7abd8762aed5e",
          "message": "fix(manifest): keep a report or dashboard moved between folders out of destructive changes (#1448)\n\nCloses #1445",
          "timestamp": "2026-09-17T23:14:39+02:00",
          "tree_id": "fc201be60a704cb4129a3f8cbef6ff7bfc16e234",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/50ad641173e679b7acde15af93c7abd8762aed5e"
        },
        "date": 1789680115585,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 260,
            "range": "±0.94%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 190,
            "range": "±4.65%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 197,
            "range": "±0.85%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 214,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 218,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 177,
            "range": "±4.09%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3679442,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3718514,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 473509,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 990059,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44848,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 722210,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 20418703,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 197,
            "range": "±3.84%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 48,
            "range": "±6.45%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 46,
            "range": "±4.37%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 65,
            "range": "±3.84%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3833,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 819,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 204,
            "range": "±2.32%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 24,
            "range": "±1.04%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±1.09%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6825,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1128,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 685,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 141995,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 29809,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 22736,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 4825,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5379,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1155,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 24560,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 380354,
            "range": "±14.72%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 8234,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 82306,
            "range": "±8.06%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2566,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 21806,
            "range": "±5.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 32,
            "range": "±4.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 7,
            "range": "±2.00%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 5,
            "range": "±2.90%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±2.03%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19539,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16584,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16852,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1282,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1177,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1177,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 122,
            "range": "±1.70%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 118,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 117,
            "range": "±1.26%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 23103,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1735,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 173,
            "range": "±0.81%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a182b214001e490aadf56273af960e9c7c5c073d",
          "message": "fix(manifest): apply the ignore files to renamed components (#1451)\n\nGate both sides of a git-detected rename through the ignore files, and move the undeletable-type policy off the path pattern onto the type so every route converges on it.\n\ncloses #1447",
          "timestamp": "2026-09-18T15:04:58+02:00",
          "tree_id": "822879d6d7bad1cdab9f6c8afb7fa14df0948787",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/a182b214001e490aadf56273af960e9c7c5c073d"
        },
        "date": 1789737126831,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 256,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 185,
            "range": "±4.58%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 195,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 208,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 214,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 175,
            "range": "±4.10%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3575512,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3673974,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 474617,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1008031,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43797,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 706522,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 20287182,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 187,
            "range": "±2.81%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 49,
            "range": "±5.09%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 46,
            "range": "±4.52%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 64,
            "range": "±3.78%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 3899,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 826,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 216,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 24,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6723,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1133,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 678,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 138149,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 29800,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 19009,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 4938,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 4427,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1187,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 24093,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 334806,
            "range": "±16.10%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 8444,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 82822,
            "range": "±8.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2639,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 21522,
            "range": "±5.45%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 31,
            "range": "±4.56%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 6,
            "range": "±1.68%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 5,
            "range": "±3.06%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 4,
            "range": "±2.95%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19113,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16398,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16982,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1312,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1195,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1213,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 129,
            "range": "±0.90%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 120,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 122,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 23666,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1730,
            "range": "±0.72%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 171,
            "range": "±0.89%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e0c65c99dd514589dc819347071be4c82715b5d",
          "message": "test(perf): run benchmarks on the compiled lib outside vite's module runner",
          "timestamp": "2026-09-25T19:01:28+02:00",
          "tree_id": "e277553472ffd1b6886c5583c0c83a9f90c36eb3",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/8e0c65c99dd514589dc819347071be4c82715b5d"
        },
        "date": 1790356113904,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 581,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 407,
            "range": "±1.00%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 353,
            "range": "±1.14%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 417,
            "range": "±1.12%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 416,
            "range": "±1.03%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 361,
            "range": "±1.08%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 5660735,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 5608826,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 593202,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1266718,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 57675,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 802544,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 35939829,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 296,
            "range": "±5.60%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 82,
            "range": "±5.68%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 63,
            "range": "±5.14%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 89,
            "range": "±4.50%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 7519,
            "range": "±4.01%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1396,
            "range": "±4.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 351,
            "range": "±4.56%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 46,
            "range": "±2.65%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 8,
            "range": "±1.92%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 8686,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 2509,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1516,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 205695,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 68772,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 32534,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 11207,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 7779,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2749,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 32606,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 911444,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 14067,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 137700,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 4644,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 34257,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 29,
            "range": "±20.76%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 10,
            "range": "±6.75%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 7,
            "range": "±2.79%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 7,
            "range": "±3.82%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18491,
            "range": "±8.09%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16709,
            "range": "±8.78%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16093,
            "range": "±9.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1406,
            "range": "±9.04%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1208,
            "range": "±9.09%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1239,
            "range": "±9.08%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 133,
            "range": "±8.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 120,
            "range": "±10.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 124,
            "range": "±9.01%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 37140,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1832,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 162,
            "range": "±1.77%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29e9037ad8aecc3715d4373ba1b83814251bac79",
          "message": "fix(ignore): apply the destructive ignore file to in-file deletions",
          "timestamp": "2026-09-30T13:46:31+02:00",
          "tree_id": "664e59b101198f3de9c8440cec303e0d88e4efca",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/29e9037ad8aecc3715d4373ba1b83814251bac79"
        },
        "date": 1790769219549,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 516,
            "range": "±1.70%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 375,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 338,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 360,
            "range": "±1.75%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 377,
            "range": "±0.72%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 319,
            "range": "±0.90%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 5022681,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 5005100,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 592665,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1286564,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 52636,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 728794,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 28188526,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 303,
            "range": "±5.19%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 77,
            "range": "±8.91%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 70,
            "range": "±5.53%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 103,
            "range": "±2.79%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5919,
            "range": "±3.59%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1195,
            "range": "±4.08%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 322,
            "range": "±4.03%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 39,
            "range": "±3.18%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 7,
            "range": "±1.69%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 9414,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 2413,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1357,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 200575,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 62090,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 31687,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 9687,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 7517,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2329,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 32973,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 424906,
            "range": "±14.92%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 12018,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103692,
            "range": "±8.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 4007,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 27898,
            "range": "±5.58%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 39,
            "range": "±25.54%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 10,
            "range": "±4.31%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 7,
            "range": "±2.10%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 6,
            "range": "±3.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18249,
            "range": "±8.01%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16041,
            "range": "±8.95%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16071,
            "range": "±9.01%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1340,
            "range": "±8.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1230,
            "range": "±9.53%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1228,
            "range": "±9.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 131,
            "range": "±8.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 123,
            "range": "±10.22%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 123,
            "range": "±10.71%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 30937,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2263,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 220,
            "range": "±0.71%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bceb7ba7d4c5418e14928fd27c4c88d08c2f1823",
          "message": "fix(include): compare included files against the empty tree (#1473)",
          "timestamp": "2026-09-30T15:23:14+02:00",
          "tree_id": "d93986dbca51fa5353e481f9c261a970d99f3183",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/bceb7ba7d4c5418e14928fd27c4c88d08c2f1823"
        },
        "date": 1790775065977,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 412,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 282,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 258,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 273,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 285,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 248,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3880260,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3999862,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 476436,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1015695,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 45523,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 766299,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 23259357,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 208,
            "range": "±4.04%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 50,
            "range": "±6.66%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 48,
            "range": "±2.90%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 65,
            "range": "±5.65%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5065,
            "range": "±0.72%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1098,
            "range": "±0.96%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 293,
            "range": "±1.28%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 32,
            "range": "±0.96%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±1.37%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6960,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1688,
            "range": "±0.94%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1032,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 149231,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 46728,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 22803,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7280,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5239,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1767,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 24942,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 768589,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 9012,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103945,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2891,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 25069,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 35,
            "range": "±5.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 7,
            "range": "±1.66%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±3.57%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±5.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 13325,
            "range": "±7.96%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 11762,
            "range": "±7.73%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 11761,
            "range": "±8.03%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1010,
            "range": "±7.63%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 916,
            "range": "±7.89%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 907,
            "range": "±8.05%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 100,
            "range": "±8.21%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 93,
            "range": "±8.00%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 94,
            "range": "±8.22%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 24454,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1827,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 180,
            "range": "±0.83%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ca8111d0c91d2013d3787dac8680531e6a0c854b",
          "message": "fix(esr): include decomposed schema yaml changes in the delta (#1481)\n\nCo-authored-by: mariabecker-egh <253889213+mariabecker-egh@users.noreply.github.com>",
          "timestamp": "2026-10-07T09:20:23+02:00",
          "tree_id": "c21998e7e09aa175a3e770a6981d8b28eda414a2",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/ca8111d0c91d2013d3787dac8680531e6a0c854b"
        },
        "date": 1791358042257,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 407,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 284,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 257,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 279,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 287,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 249,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3856263,
            "range": "±0.73%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3994827,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 474558,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1008368,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44903,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 729846,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 23155062,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 199,
            "range": "±4.77%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 48,
            "range": "±5.87%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 46,
            "range": "±4.40%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 64,
            "range": "±4.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4847,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1077,
            "range": "±0.90%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 289,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 32,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±1.50%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6674,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1644,
            "range": "±0.96%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1043,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 143993,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 46279,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 22586,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7278,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5332,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1768,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 24295,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 785832,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 9023,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 104197,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2863,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24542,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 34,
            "range": "±4.63%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 7,
            "range": "±1.69%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±1.98%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±2.59%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 12852,
            "range": "±8.66%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 11663,
            "range": "±8.81%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 11742,
            "range": "±8.79%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1021,
            "range": "±8.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 921,
            "range": "±8.50%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 931,
            "range": "±8.21%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 95,
            "range": "±9.55%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 90,
            "range": "±8.80%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 92,
            "range": "±8.72%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 24540,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1799,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 175,
            "range": "±0.83%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eed7a90fa61075b8c180062d52454eb0044cb93a",
          "message": "fix(changes-manifest): keep a rename only when both sides were emitted",
          "timestamp": "2026-10-07T09:44:57+02:00",
          "tree_id": "e7bfd451b289c6cfa2bccbfee5261b4cdbce70be",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/eed7a90fa61075b8c180062d52454eb0044cb93a"
        },
        "date": 1791359518638,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 484,
            "range": "±1.22%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 363,
            "range": "±1.27%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 324,
            "range": "±1.42%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 359,
            "range": "±1.27%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 349,
            "range": "±1.39%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 297,
            "range": "±1.14%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 4801173,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 4866879,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 507988,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1044622,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 49442,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 751496,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 22851476,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 258,
            "range": "±6.05%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 74,
            "range": "±4.28%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 60,
            "range": "±4.50%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 82,
            "range": "±6.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 7873,
            "range": "±0.75%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1394,
            "range": "±0.96%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 348,
            "range": "±1.54%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 41,
            "range": "±2.42%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 7,
            "range": "±1.90%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7480,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 2121,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1367,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 180856,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 56867,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 27246,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 9769,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 6634,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2406,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 29181,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 815859,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 11652,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 118010,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3802,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 28925,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 44,
            "range": "±6.48%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 9,
            "range": "±2.09%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.04%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 6,
            "range": "±2.83%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 15918,
            "range": "±8.84%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 14125,
            "range": "±9.14%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 14298,
            "range": "±9.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1198,
            "range": "±9.27%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1094,
            "range": "±9.84%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1100,
            "range": "±9.94%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 117,
            "range": "±9.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 106,
            "range": "±10.21%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 109,
            "range": "±9.38%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 32215,
            "range": "±0.85%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2008,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 161,
            "range": "±1.05%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0fc81f0f5a092187884393555945c7edb4d6da77",
          "message": "feat: suppress pure moves from the manifests and the delta copy",
          "timestamp": "2026-10-11T16:20:37+02:00",
          "tree_id": "428b3de6a7ee3755f58f336fa46e2f9d1dec54d7",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/0fc81f0f5a092187884393555945c7edb4d6da77"
        },
        "date": 1791728913818,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 424,
            "range": "±1.02%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 292,
            "range": "±1.18%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 262,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 273,
            "range": "±2.18%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 293,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 258,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3973619,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 4017371,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 451650,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 911578,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 45463,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 838695,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 21389185,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 238,
            "range": "±6.88%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 68,
            "range": "±6.08%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 59,
            "range": "±5.81%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 82,
            "range": "±5.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5955,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1128,
            "range": "±0.95%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 302,
            "range": "±1.00%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 32,
            "range": "±1.85%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±1.62%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6847,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1774,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1074,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 157975,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 46145,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 24968,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7320,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5971,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1798,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 83697,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 732786,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 13354,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 107318,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3455,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24677,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 43,
            "range": "±5.05%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 8,
            "range": "±1.67%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1587529,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 11,
            "range": "±1.05%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 11,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 19,
            "range": "±4.05%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 40,
            "range": "±4.43%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 15,
            "range": "±1.07%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 10,
            "range": "±2.71%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.29%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±3.67%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 13175,
            "range": "±7.69%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 11743,
            "range": "±7.84%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 11849,
            "range": "±8.15%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1022,
            "range": "±7.69%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 912,
            "range": "±7.86%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 902,
            "range": "±8.19%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 102,
            "range": "±8.18%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 92,
            "range": "±9.81%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 94,
            "range": "±9.30%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 22249,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1525,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 147,
            "range": "±1.02%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e606fd1bc7729d05c77acf0b9d3fe7eb24c66f26",
          "message": "fix: list each resource component once under generate-delta",
          "timestamp": "2026-10-11T18:53:47+02:00",
          "tree_id": "a203781ad43aa0209297d837dd2c67022091d3d6",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/e606fd1bc7729d05c77acf0b9d3fe7eb24c66f26"
        },
        "date": 1791738112650,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 407,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 277,
            "range": "±0.86%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 258,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 282,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 281,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 247,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3880220,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3960835,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 483083,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1016891,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 46284,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 763309,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 23310402,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 202,
            "range": "±5.55%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 52,
            "range": "±5.52%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 47,
            "range": "±4.24%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 66,
            "range": "±2.75%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4666,
            "range": "±3.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 968,
            "range": "±4.15%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 280,
            "range": "±3.15%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 31,
            "range": "±1.74%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±1.56%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6687,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1686,
            "range": "±0.91%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1043,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 150334,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 46403,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 23414,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7217,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5610,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1770,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 79687,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 787661,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 12258,
            "range": "±0.72%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 107969,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3186,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24036,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 33,
            "range": "±4.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 7,
            "range": "±2.27%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1945509,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 11,
            "range": "±1.18%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 11,
            "range": "±1.50%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 19,
            "range": "±3.29%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 39,
            "range": "±4.23%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 15,
            "range": "±1.67%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 10,
            "range": "±2.59%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.77%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±3.80%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 72,
            "range": "±2.06%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 15,
            "range": "±2.26%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 12753,
            "range": "±8.05%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 11687,
            "range": "±8.03%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 12166,
            "range": "±7.88%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1009,
            "range": "±8.05%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 895,
            "range": "±8.63%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 912,
            "range": "±8.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 101,
            "range": "±8.20%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 92,
            "range": "±8.82%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 89,
            "range": "±9.27%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 24692,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1846,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 183,
            "range": "±0.84%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "feeb28325fc0e362c9d41b716f970320ada19550",
          "message": "fix: anchor component copies and list each type directory once under generate-delta\n\nfix: copy only files whose path starts with the component path\nperf: list each component parent directory once per revision",
          "timestamp": "2026-10-11T23:36:42+02:00",
          "tree_id": "12b3fc92147034300403d49b9c2a9d3f3ff45c61",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/feeb28325fc0e362c9d41b716f970320ada19550"
        },
        "date": 1791755103821,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 407,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 283,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 259,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 282,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 287,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 248,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3826466,
            "range": "±0.73%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3850218,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 482592,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1013210,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44717,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 745486,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 23330375,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 203,
            "range": "±5.67%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 49,
            "range": "±6.82%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 46,
            "range": "±3.80%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 65,
            "range": "±2.87%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5376,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1183,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 311,
            "range": "±0.97%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 31,
            "range": "±0.92%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±1.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6657,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1725,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1031,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 145151,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 46315,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 23113,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7248,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5426,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1761,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 76169,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 829014,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 12251,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 106525,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3196,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24487,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 33,
            "range": "±5.07%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 7,
            "range": "±1.47%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1930869,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 11,
            "range": "±2.05%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 11,
            "range": "±1.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 19,
            "range": "±3.03%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 40,
            "range": "±4.48%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 15,
            "range": "±2.28%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 10,
            "range": "±2.31%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.55%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±3.89%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 69,
            "range": "±2.27%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 14,
            "range": "±2.50%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 60,
            "range": "±1.47%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 29,
            "range": "±2.88%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 12928,
            "range": "±8.01%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 11768,
            "range": "±7.99%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 12004,
            "range": "±8.07%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 986,
            "range": "±8.14%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 917,
            "range": "±8.21%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 916,
            "range": "±8.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 100,
            "range": "±8.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 93,
            "range": "±8.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 93,
            "range": "±8.25%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 25029,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1840,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 181,
            "range": "±0.88%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2632d433f4a8605bee3db6724e511641cb801530",
          "message": "feat(metadata): support 2 new metadata types\n\nBumps @salesforce/source-deploy-retrieve from 13.4.5 to 13.5.0.\n\n### New types\n\n- ExtlClntAppAttestConfigurablePolicies\n- ExtlClntAppAttestSettings",
          "timestamp": "2026-10-19T06:34:40Z",
          "tree_id": "6a2e339c0b88b2d2468713f6f8830115e1ee1d4f",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/2632d433f4a8605bee3db6724e511641cb801530"
        },
        "date": 1792392210662,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 404,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 282,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 258,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 277,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 282,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 245,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3710291,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3806964,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 468519,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 988200,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43747,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 781873,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 23241507,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 187,
            "range": "±5.61%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 51,
            "range": "±5.16%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 46,
            "range": "±4.40%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 65,
            "range": "±2.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5373,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1180,
            "range": "±0.90%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 313,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 32,
            "range": "±0.93%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±1.50%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6850,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1713,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1024,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 148175,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 46258,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 22704,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7284,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5295,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1737,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 75558,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 798465,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 11911,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103767,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3088,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24180,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 35,
            "range": "±5.48%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 7,
            "range": "±1.78%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1904586,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 10,
            "range": "±1.32%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 11,
            "range": "±1.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 19,
            "range": "±2.92%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 39,
            "range": "±4.70%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 15,
            "range": "±1.59%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 10,
            "range": "±2.80%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±3.11%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 6,
            "range": "±4.00%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 69,
            "range": "±2.19%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 14,
            "range": "±1.69%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 61,
            "range": "±1.58%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 29,
            "range": "±2.72%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 12930,
            "range": "±8.19%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 11829,
            "range": "±7.94%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 11878,
            "range": "±8.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1001,
            "range": "±8.20%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 896,
            "range": "±8.75%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 900,
            "range": "±8.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 101,
            "range": "±8.03%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 91,
            "range": "±9.44%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 93,
            "range": "±9.28%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 24462,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1830,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 178,
            "range": "±1.66%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2a0917d5f51601aebe1d78e3f7436f6c1fab250",
          "message": "fix: report why sfdx-project.json at --to is unusable instead of looking the api version up (#1508)",
          "timestamp": "2026-10-19T18:45:51+02:00",
          "tree_id": "1499b9ccce0b9485553c70fa18a9747e96fdea6f",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/e2a0917d5f51601aebe1d78e3f7436f6c1fab250"
        },
        "date": 1792429383378,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 415,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 289,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 262,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 283,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 289,
            "range": "±0.86%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 248,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3876431,
            "range": "±0.72%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 4073458,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 468369,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1009901,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 45358,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 751328,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 23226495,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 197,
            "range": "±3.73%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 50,
            "range": "±4.97%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 43,
            "range": "±6.16%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 62,
            "range": "±3.60%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5447,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1176,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 314,
            "range": "±0.86%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 32,
            "range": "±1.65%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±1.57%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6681,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1725,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1057,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 147727,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 46991,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 23222,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7323,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5461,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1782,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 78748,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 784258,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 12376,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 104256,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3195,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24644,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 35,
            "range": "±4.64%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 7,
            "range": "±1.30%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1926005,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 11,
            "range": "±1.97%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 11,
            "range": "±1.65%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 19,
            "range": "±3.94%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 39,
            "range": "±4.14%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 15,
            "range": "±2.08%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 10,
            "range": "±2.10%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.79%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 6,
            "range": "±3.45%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 72,
            "range": "±2.29%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 14,
            "range": "±2.35%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 62,
            "range": "±1.55%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 30,
            "range": "±2.69%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 13083,
            "range": "±8.20%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 11754,
            "range": "±8.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 12131,
            "range": "±8.10%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1025,
            "range": "±7.96%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 936,
            "range": "±8.14%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 945,
            "range": "±7.79%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 100,
            "range": "±9.55%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 95,
            "range": "±8.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 91,
            "range": "±8.84%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 24662,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1844,
            "range": "±0.59%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 180,
            "range": "±0.89%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22755c54dd7baba8bca1ed5253b64aacb5aaf25b",
          "message": "fix: read deep delta chains and alternate object stores with tsgit 6",
          "timestamp": "2026-10-22T09:28:04+02:00",
          "tree_id": "af39f9032c98becbdbc5a2a661bae9911e350cf7",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/22755c54dd7baba8bca1ed5253b64aacb5aaf25b"
        },
        "date": 1792655417440,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 396,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 276,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 252,
            "range": "±0.75%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 274,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 276,
            "range": "±1.11%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 241,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3704742,
            "range": "±0.86%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3934624,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 437116,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 986702,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43675,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 685689,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 23178838,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 804,
            "range": "±5.96%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 259,
            "range": "±5.38%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 211,
            "range": "±6.30%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 231,
            "range": "±7.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4671,
            "range": "±2.78%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1011,
            "range": "±3.10%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 259,
            "range": "±3.47%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 30,
            "range": "±1.33%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 5,
            "range": "±1.58%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6271,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1641,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1012,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 147004,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 45550,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 21776,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7020,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 5197,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1720,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 78932,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 750836,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 12273,
            "range": "±2.10%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 103241,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3205,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 24607,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 76,
            "range": "±9.01%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 14,
            "range": "±2.54%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1697158,
            "range": "±2.95%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 10,
            "range": "±1.85%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 10,
            "range": "±1.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 18,
            "range": "±4.20%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 38,
            "range": "±4.28%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 15,
            "range": "±0.91%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 10,
            "range": "±2.35%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.92%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±3.59%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 68,
            "range": "±2.36%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 13,
            "range": "±1.76%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 56,
            "range": "±1.75%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 27,
            "range": "±3.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 11698,
            "range": "±9.77%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 11612,
            "range": "±8.48%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 11326,
            "range": "±9.54%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 972,
            "range": "±8.75%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 878,
            "range": "±9.10%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 849,
            "range": "±10.62%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 91,
            "range": "±9.82%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 87,
            "range": "±11.14%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 88,
            "range": "±11.74%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 24393,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1763,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 174,
            "range": "±1.06%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd9ed66cebea577bd5c3898257ce1c60fd72d111",
          "message": "ci: build sdr registry bumps fully and merge them only when green (#1537)",
          "timestamp": "2026-11-03T20:14:40+01:00",
          "tree_id": "590ef4b32b8b9d3ceb1ae72273eeaf3a67af9095",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/cd9ed66cebea577bd5c3898257ce1c60fd72d111"
        },
        "date": 1793734008376,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 260,
            "range": "±9.15%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 184,
            "range": "±0.88%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 160,
            "range": "±16.45%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 176,
            "range": "±10.24%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 190,
            "range": "±8.48%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 190,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 4740523,
            "range": "±0.96%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 5091326,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 563633,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1293818,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 51672,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 652825,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 26458438,
            "range": "±0.06%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1141,
            "range": "±4.45%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 338,
            "range": "±3.16%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 284,
            "range": "±2.98%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 248,
            "range": "±7.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 6041,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1246,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 314,
            "range": "±0.97%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 23,
            "range": "±8.00%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 5,
            "range": "±2.29%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 10321,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1226,
            "range": "±4.70%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 895,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 269549,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 59284,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 40404,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 8948,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 9595,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2129,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 102407,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1037821,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 14811,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 182192,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3843,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 45053,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 57,
            "range": "±35.07%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 16,
            "range": "±4.49%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 2137883,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 12,
            "range": "±1.11%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 12,
            "range": "±2.10%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 18,
            "range": "±2.33%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 38,
            "range": "±2.30%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 16,
            "range": "±2.08%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 13,
            "range": "±3.41%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.48%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 6,
            "range": "±2.83%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 84,
            "range": "±1.59%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 15,
            "range": "±1.68%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 67,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 33,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 291,
            "range": "±1.16%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 149,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 23570,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 20534,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 20992,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1663,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1569,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1562,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 152,
            "range": "±1.71%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 158,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 157,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 32559,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2490,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 229,
            "range": "±1.28%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rafesthain.alexis@gmail.com",
            "name": "Alexis Rafesthain",
            "username": "arafesthain"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d4a44dd2889e78e38159e38e3a08cd2c70fecc4",
          "message": "fix: preserve Flow translations when locale files also change\n\nCo-authored-by: Sébastien Colladon <colladonsebastien@gmail.com>",
          "timestamp": "2026-11-04T21:12:24+01:00",
          "tree_id": "fdc68a666e497a3ea1a020c2b001b9d89b517d7a",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/3d4a44dd2889e78e38159e38e3a08cd2c70fecc4"
        },
        "date": 1793823864745,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 233,
            "range": "±9.83%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 166,
            "range": "±1.25%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 141,
            "range": "±19.26%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 167,
            "range": "±11.52%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 170,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 162,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3797133,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3743860,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 467741,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 997796,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44508,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 669610,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 22089059,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 853,
            "range": "±4.94%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 296,
            "range": "±1.87%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 246,
            "range": "±2.59%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 247,
            "range": "±5.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5158,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1069,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 271,
            "range": "±1.44%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 20,
            "range": "±7.97%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±2.29%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7030,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1066,
            "range": "±5.03%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 788,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 198568,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 48909,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 28135,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7354,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 6145,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1758,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 77667,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 876489,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 11637,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 152851,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2962,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 35403,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 74,
            "range": "±9.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 15,
            "range": "±4.38%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1946609,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 10,
            "range": "±1.59%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 10,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 15,
            "range": "±2.10%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 32,
            "range": "±3.43%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 14,
            "range": "±1.92%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 11,
            "range": "±2.66%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.71%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±2.70%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 75,
            "range": "±1.25%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 14,
            "range": "±1.84%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 61,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 28,
            "range": "±3.68%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 212,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 106,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 17536,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 15362,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 15699,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1257,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1178,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1178,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 118,
            "range": "±1.75%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 119,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 118,
            "range": "±0.93%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 28249,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2107,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 199,
            "range": "±0.76%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "126eb6e4a8f5edad3377201415598c35d8427b1b",
          "message": "fix: keep an object translation packaged when one of its field translations is deleted",
          "timestamp": "2026-11-04T22:39:28+01:00",
          "tree_id": "9dc0a3415d4fdb9cc35996a3fd1c753c43bff0f6",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/126eb6e4a8f5edad3377201415598c35d8427b1b"
        },
        "date": 1793828873749,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 223,
            "range": "±5.08%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 156,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 128,
            "range": "±19.14%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 158,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 154,
            "range": "±6.97%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 153,
            "range": "±9.52%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3849988,
            "range": "±0.33%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3924582,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 464004,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1024162,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 43392,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 586088,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 20866233,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 968,
            "range": "±4.48%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 300,
            "range": "±2.00%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 256,
            "range": "±2.72%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 256,
            "range": "±5.82%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4857,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1027,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 267,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 19,
            "range": "±7.57%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±2.29%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 8057,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1027,
            "range": "±5.27%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 758,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 222300,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 50123,
            "range": "±0.44%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 33203,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7512,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 7611,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1804,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 87166,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 834182,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 12856,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 149991,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 3283,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 37025,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 80,
            "range": "±10.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 14,
            "range": "±4.02%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1780366,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 9,
            "range": "±2.26%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 10,
            "range": "±1.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 15,
            "range": "±2.03%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 32,
            "range": "±1.98%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 14,
            "range": "±1.59%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 11,
            "range": "±3.65%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±3.03%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±2.63%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 69,
            "range": "±1.89%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 13,
            "range": "±2.28%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 58,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 27,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 225,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 113,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19126,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 17066,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17198,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1413,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1324,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1310,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 130,
            "range": "±1.89%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 128,
            "range": "±2.81%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 133,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 26240,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2100,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 191,
            "range": "±0.81%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36ee48c41dad89c58207401dbf9d1a55de38f857",
          "message": "fix: sort CustomObject alphabetically in generated manifests",
          "timestamp": "2026-11-10T09:54:23+01:00",
          "tree_id": "ad6a124218766fa558d671c19f886c0e0364bd00",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/36ee48c41dad89c58207401dbf9d1a55de38f857"
        },
        "date": 1794301414804,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 240,
            "range": "±8.49%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 177,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 161,
            "range": "±15.25%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 171,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 180,
            "range": "±6.11%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 192,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 4872152,
            "range": "±0.83%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 4920895,
            "range": "±3.68%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 598190,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1286330,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 54888,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 641737,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 26723348,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1235,
            "range": "±5.16%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 358,
            "range": "±3.88%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 309,
            "range": "±3.39%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 302,
            "range": "±6.06%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 6610,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1337,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 323,
            "range": "±0.98%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 22,
            "range": "±7.10%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±2.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 10670,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1229,
            "range": "±4.63%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 949,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 274961,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 63146,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 43646,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 9488,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 9923,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2179,
            "range": "±1.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 109241,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 929386,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 16329,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 188909,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 4204,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 46589,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 57,
            "range": "±28.08%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 16,
            "range": "±11.06%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 2253783,
            "range": "±2.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 11,
            "range": "±2.39%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 11,
            "range": "±1.55%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 19,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 39,
            "range": "±4.97%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 15,
            "range": "±2.00%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 14,
            "range": "±2.94%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.43%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 6,
            "range": "±2.45%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 78,
            "range": "±1.96%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 15,
            "range": "±2.09%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 63,
            "range": "±3.77%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 31,
            "range": "±1.04%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 264,
            "range": "±0.93%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 114,
            "range": "±1.00%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 25402,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 21948,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 23907,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1745,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1717,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1716,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 154,
            "range": "±1.85%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 172,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 174,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 33660,
            "range": "±0.73%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2607,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 246,
            "range": "±0.76%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23b3ac0df9d343091717b3bbc018050b67b661ce",
          "message": "perf: index grep candidates and diff each object translation parent once (#1559)",
          "timestamp": "2026-11-18T09:31:49+01:00",
          "tree_id": "bb122a313dc2caccaf730b3077e4b190d429fea3",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/23b3ac0df9d343091717b3bbc018050b67b661ce"
        },
        "date": 1794991201360,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 347,
            "range": "±9.62%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 248,
            "range": "±7.97%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 198,
            "range": "±15.72%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 224,
            "range": "±10.99%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 239,
            "range": "±7.17%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 219,
            "range": "±15.87%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 5499383,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 5528871,
            "range": "±1.58%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 621212,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1368419,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 61718,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 1080988,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 26519929,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1546,
            "range": "±4.17%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 457,
            "range": "±3.61%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 376,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 351,
            "range": "±3.82%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-500",
            "value": 322,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 160,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 395,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 196,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 9713,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1703,
            "range": "±0.70%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 437,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 27,
            "range": "±7.91%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±2.42%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-25-children",
            "value": 236,
            "range": "±0.97%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-50-children",
            "value": 122,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 10776,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1616,
            "range": "±4.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1186,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 287727,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 78530,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 40654,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 12158,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 9127,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2760,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 123253,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1322000,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 18115,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 235302,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 4779,
            "range": "±0.13%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 57220,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 137,
            "range": "±7.60%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 23,
            "range": "±6.07%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 3131092,
            "range": "±1.83%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 17,
            "range": "±2.53%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 17,
            "range": "±1.87%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 24,
            "range": "±1.54%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 49,
            "range": "±3.68%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 22,
            "range": "±2.00%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 16,
            "range": "±3.59%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 9,
            "range": "±3.15%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 8,
            "range": "±2.91%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 113,
            "range": "±4.89%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 22,
            "range": "±3.53%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 94,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 47,
            "range": "±0.54%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 293,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 156,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 29231,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 26076,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 26543,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1975,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1816,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1812,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 184,
            "range": "±1.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 182,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 182,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 41651,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 3201,
            "range": "±0.56%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 309,
            "range": "±0.79%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78d5d9f938f06f23d0eea80340d330f3bc79c98a",
          "message": "fix: report output write failures as warnings instead of crashing (#1564)",
          "timestamp": "2026-11-18T23:52:09+01:00",
          "tree_id": "04b0cf69069210b795ed2aa04fef21a44de19d89",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/78d5d9f938f06f23d0eea80340d330f3bc79c98a"
        },
        "date": 1795042812413,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 353,
            "range": "±6.71%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 230,
            "range": "±12.70%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 219,
            "range": "±2.59%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 246,
            "range": "±6.83%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 233,
            "range": "±12.43%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 262,
            "range": "±8.62%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 7469013,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 7683148,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 931221,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 2000494,
            "range": "±1.09%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 87155,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 1178276,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 32782784,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1933,
            "range": "±3.43%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 509,
            "range": "±3.82%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 442,
            "range": "±2.21%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 417,
            "range": "±5.09%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-500",
            "value": 322,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 158,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 407,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 202,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 9151,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1683,
            "range": "±2.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 488,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 30,
            "range": "±10.06%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 6,
            "range": "±2.24%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-25-children",
            "value": 280,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-50-children",
            "value": 144,
            "range": "±0.85%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 14104,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1778,
            "range": "±3.45%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1306,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 390266,
            "range": "±0.09%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 84290,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 57585,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 13005,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 12933,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 3206,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 142622,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1475092,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 21796,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 272966,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 5896,
            "range": "±0.12%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 60009,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 147,
            "range": "±5.66%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 24,
            "range": "±4.15%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 3243029,
            "range": "±1.54%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 19,
            "range": "±2.39%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 19,
            "range": "±2.85%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 28,
            "range": "±2.63%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 57,
            "range": "±2.06%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 24,
            "range": "±3.24%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 20,
            "range": "±4.68%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 9,
            "range": "±2.51%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 8,
            "range": "±3.11%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 85,
            "range": "±8.38%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 17,
            "range": "±2.51%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 72,
            "range": "±1.92%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 40,
            "range": "±2.11%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 413,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 157,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 50,
            "range": "±4.64%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 28,
            "range": "±2.57%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 38755,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 33212,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 34027,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 2682,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 2443,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 2426,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 251,
            "range": "±1.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 244,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 240,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 54126,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 4097,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 367,
            "range": "±0.45%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b9a2e26249e50de59c088e49ae7402a91e3f41e8",
          "message": "test: remove false v8 ignores in streamingDiff (#1566)",
          "timestamp": "2026-11-19T14:32:39+01:00",
          "tree_id": "5d046fd01d024e091d4d21a224cd61fb73474d63",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/b9a2e26249e50de59c088e49ae7402a91e3f41e8"
        },
        "date": 1795095710569,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 234,
            "range": "±4.64%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 164,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 134,
            "range": "±21.13%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 159,
            "range": "±0.86%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 145,
            "range": "±16.09%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 149,
            "range": "±10.15%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3977629,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 4187278,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 466797,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 979671,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 47263,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 832475,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 30109426,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 995,
            "range": "±5.40%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 292,
            "range": "±3.10%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 249,
            "range": "±2.30%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 253,
            "range": "±5.83%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-500",
            "value": 174,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 86,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 223,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 110,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 5574,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1050,
            "range": "±0.73%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 271,
            "range": "±0.95%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 20,
            "range": "±5.18%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±2.30%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-25-children",
            "value": 136,
            "range": "±1.97%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-50-children",
            "value": 71,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 7414,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1026,
            "range": "±5.03%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 743,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 195174,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 46970,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 29731,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 7190,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 6942,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1600,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 81462,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 839714,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 11244,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 157783,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2996,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 37081,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 78,
            "range": "±9.97%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 15,
            "range": "±3.93%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1600482,
            "range": "±2.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 10,
            "range": "±2.39%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 10,
            "range": "±1.05%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 15,
            "range": "±2.10%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 32,
            "range": "±3.46%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 14,
            "range": "±1.69%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 11,
            "range": "±2.53%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.62%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±2.78%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 63,
            "range": "±1.27%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 12,
            "range": "±2.06%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 53,
            "range": "±1.02%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 25,
            "range": "±3.22%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 204,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 103,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 32,
            "range": "±3.96%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 16,
            "range": "±2.01%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 19458,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16594,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 17010,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1320,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1205,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1214,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 123,
            "range": "±1.72%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 124,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 124,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 25281,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 1883,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 184,
            "range": "±0.92%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "276b9d7b15922dafce02ff7ce1d6f488e452fcdf",
          "message": "perf: memoize the boundary resolver's type-directory scan and reuse from-side parsed children in in-file diffs (#1568)",
          "timestamp": "2026-11-20T09:32:43+01:00",
          "tree_id": "932bad2032b6c2e57a24f2c10ff3691697efa516",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/276b9d7b15922dafce02ff7ce1d6f488e452fcdf"
        },
        "date": 1795164052775,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 293,
            "range": "±8.99%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 194,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 192,
            "range": "±0.97%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 192,
            "range": "±13.49%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 201,
            "range": "±8.65%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 202,
            "range": "±0.88%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 5333094,
            "range": "±0.78%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 5590127,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 582837,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1286625,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 55749,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 1033523,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 30046975,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1405,
            "range": "±4.57%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 407,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 338,
            "range": "±2.49%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 312,
            "range": "±5.85%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-500",
            "value": 281,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 136,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 356,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 177,
            "range": "±0.24%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 8862,
            "range": "±0.90%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1593,
            "range": "±0.88%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 397,
            "range": "±0.95%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 24,
            "range": "±7.51%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 5,
            "range": "±2.52%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-25-children",
            "value": 207,
            "range": "±1.28%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-50-children",
            "value": 103,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 9568,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1441,
            "range": "±4.69%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1093,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 285485,
            "range": "±0.10%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 72422,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 39053,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 11450,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 9386,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2740,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 120277,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1220719,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 17667,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 227151,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 4543,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 55288,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 115,
            "range": "±9.55%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 18,
            "range": "±4.34%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 2631991,
            "range": "±2.75%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 14,
            "range": "±2.08%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 14,
            "range": "±1.57%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 22,
            "range": "±2.93%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 46,
            "range": "±4.51%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 20,
            "range": "±2.07%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 15,
            "range": "±3.14%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 7,
            "range": "±2.96%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 7,
            "range": "±2.80%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 93,
            "range": "±1.36%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 18,
            "range": "±2.22%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 80,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 38,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 309,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 156,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 45,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 22,
            "range": "±2.42%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 432,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 214,
            "range": "±1.06%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 27173,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 23928,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 24795,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1808,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1629,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1641,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 155,
            "range": "±1.89%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 167,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 168,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 45,
            "range": "±2.28%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 23,
            "range": "±1.48%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 35132,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2467,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 256,
            "range": "±0.75%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "befd094fa23486d24f83b589d65822bd108b87ff",
          "message": "feat(metadata): support ComputeApp\n\nBumps @salesforce/source-deploy-retrieve from 13.13.0 to 13.14.1.\n\n### New types\n\n- ComputeApp",
          "timestamp": "2026-11-27T07:27:20+01:00",
          "tree_id": "dc5c31bbac7028531a657e161400410b5eaf6d18",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/befd094fa23486d24f83b589d65822bd108b87ff"
        },
        "date": 1795761370772,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 334,
            "range": "±7.17%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 212,
            "range": "±13.22%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 220,
            "range": "±1.31%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 235,
            "range": "±7.60%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 219,
            "range": "±12.94%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 238,
            "range": "±8.03%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 6999931,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 7495910,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 893838,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1943037,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 85546,
            "range": "±0.15%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 948061,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 31793648,
            "range": "±0.05%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1827,
            "range": "±4.82%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 530,
            "range": "±2.26%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 462,
            "range": "±1.27%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 435,
            "range": "±6.12%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-500",
            "value": 300,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 137,
            "range": "±1.99%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 376,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 183,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 8663,
            "range": "±0.58%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1757,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 450,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 28,
            "range": "±7.59%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 5,
            "range": "±2.66%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-25-children",
            "value": 245,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-50-children",
            "value": 121,
            "range": "±0.57%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 13336,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1680,
            "range": "±3.55%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1169,
            "range": "±1.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 369996,
            "range": "±0.14%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 79964,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 50809,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 12681,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 12274,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2957,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 138487,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1415171,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 18973,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 259377,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 5409,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 56769,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 131,
            "range": "±8.52%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 20,
            "range": "±5.77%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 2966989,
            "range": "±2.96%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 16,
            "range": "±4.00%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 16,
            "range": "±2.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 23,
            "range": "±1.41%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 51,
            "range": "±5.05%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 22,
            "range": "±3.08%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 19,
            "range": "±4.81%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 9,
            "range": "±2.44%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 7,
            "range": "±2.77%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 104,
            "range": "±4.00%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 20,
            "range": "±1.97%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 96,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 42,
            "range": "±4.31%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 430,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 205,
            "range": "±3.14%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 57,
            "range": "±1.36%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 27,
            "range": "±2.12%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 536,
            "range": "±0.73%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 267,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 37536,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 31858,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 32294,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 2465,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 2427,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 2405,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 208,
            "range": "±6.06%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 235,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 235,
            "range": "±0.62%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 60,
            "range": "±2.65%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 31,
            "range": "±1.60%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 52656,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 3901,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 351,
            "range": "±0.42%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9c8566bf3ec51e1b263c07d79888d5fe71f83228",
          "message": "fix: settle every manifest write and audit the test annotations (#1600)",
          "timestamp": "2026-12-15T12:06:54+01:00",
          "tree_id": "31d0b6ed61d4a910a2e391e23e22be864d3095ff",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/9c8566bf3ec51e1b263c07d79888d5fe71f83228"
        },
        "date": 1797333600826,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 257,
            "range": "±8.67%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 180,
            "range": "±1.49%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 157,
            "range": "±15.45%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 167,
            "range": "±3.73%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 178,
            "range": "±8.61%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 191,
            "range": "±1.15%",
            "unit": "ops/sec"
          },
          {
            "name": "decomposed-holder-deletions-2k",
            "value": 41,
            "range": "±3.10%",
            "unit": "ops/sec"
          },
          {
            "name": "decomposed-holder-deletions-4k",
            "value": 20,
            "range": "±1.18%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 4839840,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 5052822,
            "range": "±3.19%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 589716,
            "range": "±0.65%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1318878,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 54416,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 651981,
            "range": "±0.39%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 26669874,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1292,
            "range": "±4.38%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 369,
            "range": "±3.86%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 320,
            "range": "±2.80%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 309,
            "range": "±5.70%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-500",
            "value": 193,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 90,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 247,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 118,
            "range": "±2.89%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 6191,
            "range": "±0.90%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1245,
            "range": "±0.99%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 307,
            "range": "±1.04%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 22,
            "range": "±5.18%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±2.54%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-25-children",
            "value": 167,
            "range": "±1.16%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-50-children",
            "value": 85,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 9649,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1238,
            "range": "±4.28%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 951,
            "range": "±0.45%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 286618,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 61810,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 43459,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 9325,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 9884,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2239,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 108522,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1063072,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 16340,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 183370,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 4072,
            "range": "±0.64%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 44416,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 90,
            "range": "±10.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 16,
            "range": "±5.09%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 2095060,
            "range": "±2.30%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 13,
            "range": "±1.54%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 13,
            "range": "±1.53%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 19,
            "range": "±2.33%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 41,
            "range": "±3.72%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 16,
            "range": "±2.50%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 15,
            "range": "±3.22%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 7,
            "range": "±3.05%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 6,
            "range": "±2.57%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 80,
            "range": "±1.72%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 15,
            "range": "±2.61%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 65,
            "range": "±1.45%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 30,
            "range": "±2.25%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 286,
            "range": "±1.42%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 147,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 40,
            "range": "±2.72%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 20,
            "range": "±2.93%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 392,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 190,
            "range": "±1.19%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 26338,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 22867,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 23367,
            "range": "±0.38%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1781,
            "range": "±0.55%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1659,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1661,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 155,
            "range": "±1.91%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 166,
            "range": "±0.82%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 167,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 41,
            "range": "±2.36%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 21,
            "range": "±1.40%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 33251,
            "range": "±0.61%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2408,
            "range": "±1.35%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 226,
            "range": "±0.76%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72c2eed0d14a0fc069eff012bf415825a29ffd9e",
          "message": "fix: isolate each sgd() call, compare labels files in both formats and load less at start-up (#1603)",
          "timestamp": "2026-12-15T23:38:14+01:00",
          "tree_id": "96f0daa12e8698389865e2edf2f735229555527c",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/72c2eed0d14a0fc069eff012bf415825a29ffd9e"
        },
        "date": 1797375080462,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 297,
            "range": "±8.94%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 185,
            "range": "±16.02%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 194,
            "range": "±0.80%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 194,
            "range": "±12.13%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 200,
            "range": "±1.17%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 187,
            "range": "±19.52%",
            "unit": "ops/sec"
          },
          {
            "name": "decomposed-holder-deletions-2k",
            "value": 52,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "decomposed-holder-deletions-4k",
            "value": 26,
            "range": "±1.93%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 5323914,
            "range": "±0.95%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 5408911,
            "range": "±1.59%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 575442,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 1268565,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 53125,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 1051062,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 29438196,
            "range": "±0.08%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1267,
            "range": "±5.82%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 365,
            "range": "±1.77%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 338,
            "range": "±2.57%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 315,
            "range": "±4.88%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-500",
            "value": 289,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 144,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 374,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 185,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 8565,
            "range": "±0.84%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1595,
            "range": "±0.79%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 405,
            "range": "±0.77%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 25,
            "range": "±8.69%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 5,
            "range": "±2.31%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-25-children",
            "value": 209,
            "range": "±0.99%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-50-children",
            "value": 103,
            "range": "±0.74%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 8705,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1477,
            "range": "±4.54%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1115,
            "range": "±0.52%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 287620,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 76586,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 40334,
            "range": "±0.30%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 11798,
            "range": "±0.34%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 9604,
            "range": "±0.17%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 2824,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 123904,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 1134826,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 18049,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 231834,
            "range": "±0.36%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 4653,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 53336,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 110,
            "range": "±9.35%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 18,
            "range": "±4.99%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1835,
            "range": "±0.49%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 14,
            "range": "±1.29%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components-across-entries",
            "value": 14,
            "range": "±2.18%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 14,
            "range": "±2.10%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 22,
            "range": "±3.09%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 48,
            "range": "±3.84%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 19,
            "range": "±1.88%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 318,
            "range": "±3.82%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-lone-addition",
            "value": 353,
            "range": "±3.22%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-two-entries",
            "value": 362,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 8,
            "range": "±2.72%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 7,
            "range": "±2.69%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 92,
            "range": "±5.35%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 18,
            "range": "±2.00%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 78,
            "range": "±0.76%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 39,
            "range": "±2.05%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 316,
            "range": "±0.60%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 158,
            "range": "±0.63%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 46,
            "range": "±4.35%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 23,
            "range": "±2.03%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 437,
            "range": "±1.04%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 217,
            "range": "±1.01%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 26998,
            "range": "±0.32%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 24844,
            "range": "±0.35%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 24612,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1778,
            "range": "±0.89%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1772,
            "range": "±0.40%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1757,
            "range": "±0.46%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 160,
            "range": "±1.59%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 179,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 179,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 47,
            "range": "±2.51%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 24,
            "range": "±2.10%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 39540,
            "range": "±0.51%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2698,
            "range": "±0.53%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 262,
            "range": "±0.80%",
            "unit": "ops/sec"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "colladonsebastien@gmail.com",
            "name": "Sebastien",
            "username": "scolladon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9dab667643928e48096ed63cf252bb611846d9ed",
          "message": "fix: package a profile when only its login flows change (#1607)",
          "timestamp": "2026-12-16T12:00:18+01:00",
          "tree_id": "3f6271e3f216e00d78e1b1ef4cbbdc7b359bee55",
          "url": "https://github.com/scolladon/sfdx-git-delta/commit/9dab667643928e48096ed63cf252bb611846d9ed"
        },
        "date": 1797420238933,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 241,
            "range": "±4.70%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 165,
            "range": "±6.48%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 155,
            "range": "±8.79%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 160,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 148,
            "range": "±18.63%",
            "unit": "ops/sec"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 158,
            "range": "±12.61%",
            "unit": "ops/sec"
          },
          {
            "name": "decomposed-holder-deletions-2k",
            "value": 36,
            "range": "±0.92%",
            "unit": "ops/sec"
          },
          {
            "name": "decomposed-holder-deletions-4k",
            "value": 16,
            "range": "±1.66%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-equal",
            "value": 3672701,
            "range": "±0.94%",
            "unit": "ops/sec"
          },
          {
            "name": "shallow-different-last-field",
            "value": 3997108,
            "range": "±0.20%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-equal",
            "value": 467901,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "nested-different-array-length",
            "value": 984962,
            "range": "±0.18%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 44800,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 676401,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 22099904,
            "range": "±0.07%",
            "unit": "ops/sec"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 851,
            "range": "±4.79%",
            "unit": "ops/sec"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 276,
            "range": "±4.55%",
            "unit": "ops/sec"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 234,
            "range": "±4.76%",
            "unit": "ops/sec"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 248,
            "range": "±4.84%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-500",
            "value": 193,
            "range": "±0.50%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 87,
            "range": "±1.47%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 240,
            "range": "±0.41%",
            "unit": "ops/sec"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 121,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 4623,
            "range": "±0.68%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1021,
            "range": "±0.81%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 269,
            "range": "±1.27%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 19,
            "range": "±7.65%",
            "unit": "ops/sec"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 4,
            "range": "±2.07%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-25-children",
            "value": 127,
            "range": "±2.70%",
            "unit": "ops/sec"
          },
          {
            "name": "object-translation-50-children",
            "value": 69,
            "range": "±0.85%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-registry-load",
            "value": 6836,
            "range": "±0.29%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 1044,
            "range": "±4.90%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 767,
            "range": "±0.43%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 187020,
            "range": "±0.11%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 46467,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 28309,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 6959,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 6234,
            "range": "±0.16%",
            "unit": "ops/sec"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 1675,
            "range": "±0.37%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 77071,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 866614,
            "range": "±0.27%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 11265,
            "range": "±0.19%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 143018,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 2849,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 33182,
            "range": "±0.23%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 81,
            "range": "±10.03%",
            "unit": "ops/sec"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 15,
            "range": "±4.69%",
            "unit": "ops/sec"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 1330,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components",
            "value": 11,
            "range": "±1.43%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-2k-components-across-entries",
            "value": 11,
            "range": "±2.85%",
            "unit": "ops/sec"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 11,
            "range": "±1.26%",
            "unit": "ops/sec"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 15,
            "range": "±1.84%",
            "unit": "ops/sec"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 32,
            "range": "±1.85%",
            "unit": "ops/sec"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 14,
            "range": "±1.99%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 233,
            "range": "±3.12%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-lone-addition",
            "value": 240,
            "range": "±4.72%",
            "unit": "ops/sec"
          },
          {
            "name": "labels-union-two-entries",
            "value": 246,
            "range": "±4.33%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 6,
            "range": "±2.48%",
            "unit": "ops/sec"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 5,
            "range": "±2.43%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 62,
            "range": "±5.51%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 12,
            "range": "±1.46%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 55,
            "range": "±0.67%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 26,
            "range": "±3.06%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 209,
            "range": "±0.47%",
            "unit": "ops/sec"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 107,
            "range": "±0.42%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 34,
            "range": "±0.86%",
            "unit": "ops/sec"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 16,
            "range": "±1.64%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 296,
            "range": "±1.82%",
            "unit": "ops/sec"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 152,
            "range": "±0.71%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-small",
            "value": 18890,
            "range": "±0.31%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 16564,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 16783,
            "range": "±0.26%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-medium",
            "value": 1281,
            "range": "±0.48%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1191,
            "range": "±0.21%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1190,
            "range": "±0.22%",
            "unit": "ops/sec"
          },
          {
            "name": "parseXml-large",
            "value": 123,
            "range": "±1.58%",
            "unit": "ops/sec"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 120,
            "range": "±0.25%",
            "unit": "ops/sec"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 120,
            "range": "±0.28%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 31,
            "range": "±1.70%",
            "unit": "ops/sec"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 16,
            "range": "±1.41%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 27895,
            "range": "±0.69%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 2157,
            "range": "±0.66%",
            "unit": "ops/sec"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 205,
            "range": "±0.75%",
            "unit": "ops/sec"
          }
        ]
      }
    ]
  }
}