window.BENCHMARK_DATA = {
  "lastUpdate": 1797420241797,
  "repoUrl": "https://github.com/scolladon/sfdx-git-delta",
  "entries": {
    "Memory Benchmark": [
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
        "date": 1775140955928,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.3346,
            "range": "±2.03%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.9392,
            "range": "±2.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 7.8596,
            "range": "±5.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1962,
            "range": "±2.01%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0227,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0229,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0423,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.141,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.1433,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.2637,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.5809,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.6178,
            "range": "±1.33%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1.0805,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0663,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0009,
            "range": "±0.92%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.2734,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.005,
            "range": "±0.75%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1.0044,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0236,
            "range": "±0.75%",
            "unit": "ms"
          }
        ]
      }
    ],
    "Latency Benchmark": [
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
        "date": 1775859946343,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.3721,
            "range": "±2.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 2.1948,
            "range": "±3.95%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 7.0062,
            "range": "±3.52%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1838,
            "range": "±1.54%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0221,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0225,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0418,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.1377,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.141,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.2598,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.5685,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.5719,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1.0664,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0666,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0009,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.2741,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.005,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1.0143,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0232,
            "range": "±0.60%",
            "unit": "ms"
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
        "date": 1776006595400,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.3616,
            "range": "±2.09%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 2.4283,
            "range": "±4.53%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 7.1617,
            "range": "±3.66%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1871,
            "range": "±1.51%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0231,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0233,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0428,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.1414,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.1458,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.2714,
            "range": "±1.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.5841,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.5995,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1.0974,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0673,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0009,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.2669,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0049,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1.0524,
            "range": "±1.89%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0224,
            "range": "±0.38%",
            "unit": "ms"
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
        "date": 1776511964593,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.3414,
            "range": "±2.90%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 2.185,
            "range": "±3.09%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 7.9534,
            "range": "±4.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.2036,
            "range": "±1.63%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0274,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0238,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0423,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.147,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.1497,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.2593,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.5984,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.6116,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1.0669,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0686,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0009,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.277,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0049,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1.0234,
            "range": "±0.98%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0222,
            "range": "±0.58%",
            "unit": "ms"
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
        "date": 1776839150610,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2707,
            "range": "±1.92%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.7688,
            "range": "±2.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 7.1964,
            "range": "±4.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1741,
            "range": "±1.63%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0212,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0219,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0401,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.1325,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.1392,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.25,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.5501,
            "range": "±1.00%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.5617,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1.0375,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0664,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0009,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.2783,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0048,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1.0556,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0205,
            "range": "±0.46%",
            "unit": "ms"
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
        "date": 1776925580694,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2908,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.8923,
            "range": "±2.55%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 6.7325,
            "range": "±1.55%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1958,
            "range": "±1.43%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0228,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.023,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.041,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.1414,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.144,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.2551,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.5802,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.5885,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1.0745,
            "range": "±1.67%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0685,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0009,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.2713,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0048,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 1.0041,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0221,
            "range": "±0.39%",
            "unit": "ms"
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
        "date": 1776929038230,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2648,
            "range": "±1.91%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.7369,
            "range": "±2.15%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 6.3853,
            "range": "±1.87%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1752,
            "range": "±1.57%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0218,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0218,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0423,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.1353,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.1378,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.26,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.5539,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.5613,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 1.0903,
            "range": "±1.02%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0617,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.253,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0091,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.9495,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0358,
            "range": "±0.47%",
            "unit": "ms"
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
        "date": 1777316406972,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2624,
            "range": "±2.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4712,
            "range": "±2.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 6.1365,
            "range": "±3.15%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1935,
            "range": "±2.05%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0187,
            "range": "±0.86%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0026,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1148,
            "range": "±0.87%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0128,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0129,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4881,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0465,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0016,
            "range": "±0.93%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1413,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0095,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4785,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0394,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0573,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0615,
            "range": "±0.87%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0605,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.8451,
            "range": "±0.99%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8775,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8804,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 10.0065,
            "range": "±3.18%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.7257,
            "range": "±1.67%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 9.5509,
            "range": "±7.21%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0561,
            "range": "±1.47%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.7321,
            "range": "±1.51%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 7.9902,
            "range": "±1.61%",
            "unit": "ms"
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
        "date": 1777443982555,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2917,
            "range": "±2.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.63,
            "range": "±2.73%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 6.2184,
            "range": "±2.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1975,
            "range": "±1.68%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0185,
            "range": "±0.88%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0026,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0026,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1149,
            "range": "±0.99%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.014,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0139,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4927,
            "range": "±1.09%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0506,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1592,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0093,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.549,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0388,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0632,
            "range": "±0.93%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0646,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0634,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.8472,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.9118,
            "range": "±0.99%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.9006,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.6059,
            "range": "±2.82%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 9.2066,
            "range": "±2.12%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 9.349,
            "range": "±3.47%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0558,
            "range": "±1.91%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.7453,
            "range": "±2.36%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 7.8671,
            "range": "±5.43%",
            "unit": "ms"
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
        "date": 1777453063399,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2937,
            "range": "±2.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.5638,
            "range": "±2.12%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 7.0155,
            "range": "±5.70%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.2109,
            "range": "±1.73%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0194,
            "range": "±0.91%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0026,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0026,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1154,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0143,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0141,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4964,
            "range": "±0.95%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0499,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1573,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.009,
            "range": "±0.73%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.5785,
            "range": "±1.15%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0393,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0605,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0622,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0611,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.8501,
            "range": "±1.54%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8888,
            "range": "±1.20%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8711,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.5551,
            "range": "±3.73%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.7764,
            "range": "±1.58%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.8194,
            "range": "±2.39%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0545,
            "range": "±1.98%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6398,
            "range": "±1.44%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 7.0862,
            "range": "±1.72%",
            "unit": "ms"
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
        "date": 1778149996734,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2486,
            "range": "±2.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.493,
            "range": "±2.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 6.1269,
            "range": "±3.38%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1828,
            "range": "±1.76%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0171,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0026,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0026,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1057,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0132,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0131,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4496,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0462,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1463,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0089,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.5053,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.036,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0519,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.056,
            "range": "±0.73%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0552,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7462,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.7957,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7885,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.9048,
            "range": "±3.02%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.5454,
            "range": "±7.57%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.8593,
            "range": "±8.29%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0479,
            "range": "±1.17%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6333,
            "range": "±1.22%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 7.3633,
            "range": "±3.92%",
            "unit": "ms"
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
        "date": 1778164235558,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2831,
            "range": "±1.77%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.5296,
            "range": "±1.68%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 5.9752,
            "range": "±1.76%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.2049,
            "range": "±1.40%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0172,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0026,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0026,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.108,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0142,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0143,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4598,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0479,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1531,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0091,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.5348,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0378,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0563,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0623,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0605,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.823,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8747,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8729,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.1725,
            "range": "±2.77%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.7899,
            "range": "±1.12%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.8668,
            "range": "±3.00%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0501,
            "range": "±1.40%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5965,
            "range": "±1.13%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.5378,
            "range": "±1.43%",
            "unit": "ms"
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
        "date": 1778580497135,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2307,
            "range": "±2.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.1146,
            "range": "±6.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.2423,
            "range": "±3.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1067,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0132,
            "range": "±4.52%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0018,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0018,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.0797,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0092,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0092,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.3404,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.034,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0011,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.107,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0073,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3525,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0302,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0383,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0442,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0422,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.5939,
            "range": "±1.51%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.5943,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.5896,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 6.1407,
            "range": "±4.24%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 5.9174,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.7414,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.035,
            "range": "±1.09%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4979,
            "range": "±2.84%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.067,
            "range": "±6.08%",
            "unit": "ms"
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
        "date": 1778838090962,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2682,
            "range": "±2.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4233,
            "range": "±6.85%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.832,
            "range": "±1.88%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1488,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0184,
            "range": "±5.73%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1237,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0121,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0121,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.5227,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0452,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1518,
            "range": "±2.09%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0099,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4903,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0416,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.052,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.058,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0568,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7613,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8007,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8041,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.2807,
            "range": "±3.07%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.9069,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.9223,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0478,
            "range": "±1.51%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6415,
            "range": "±0.94%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.9213,
            "range": "±4.08%",
            "unit": "ms"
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
        "date": 1779723645899,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.304,
            "range": "±3.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.6822,
            "range": "±8.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 5.0324,
            "range": "±3.19%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1414,
            "range": "±1.17%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0166,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0027,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1034,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0117,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0117,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4367,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0427,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.14,
            "range": "±2.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0095,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4401,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0395,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0496,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0557,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0543,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7288,
            "range": "±1.02%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.7772,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7756,
            "range": "±0.87%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 10.0565,
            "range": "±6.24%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.5896,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.7938,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0469,
            "range": "±1.51%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.614,
            "range": "±2.30%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 8.071,
            "range": "±8.89%",
            "unit": "ms"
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
        "date": 1779726006173,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2868,
            "range": "±2.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.3715,
            "range": "±6.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7656,
            "range": "±1.88%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1393,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0164,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1011,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0137,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0127,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4308,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0433,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1472,
            "range": "±2.01%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0099,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4716,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.04,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0523,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0589,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0585,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7676,
            "range": "±0.72%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8373,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8322,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.325,
            "range": "±4.35%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.2882,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.1411,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0459,
            "range": "±1.40%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5945,
            "range": "±1.86%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.2786,
            "range": "±6.22%",
            "unit": "ms"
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
        "date": 1779727912600,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2729,
            "range": "±2.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.3614,
            "range": "±6.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7861,
            "range": "±2.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1314,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.016,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.0997,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0118,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0118,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4209,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0425,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1376,
            "range": "±2.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0095,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4263,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0392,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0484,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0546,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.054,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7036,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.7495,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7485,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.1586,
            "range": "±5.66%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.423,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.4659,
            "range": "±1.05%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0469,
            "range": "±1.56%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6136,
            "range": "±2.35%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.6266,
            "range": "±8.03%",
            "unit": "ms"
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
        "date": 1779730238471,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0011,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0241,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2764,
            "range": "±2.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4187,
            "range": "±7.69%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7955,
            "range": "±2.61%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1416,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0169,
            "range": "±4.79%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0021,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0021,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.0993,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0125,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0127,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4254,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0443,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1485,
            "range": "±2.08%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0101,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4736,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0407,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0523,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.059,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.058,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.771,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8243,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8241,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.846,
            "range": "±4.68%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.1568,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.1542,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.047,
            "range": "±1.54%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5984,
            "range": "±2.02%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.1824,
            "range": "±5.97%",
            "unit": "ms"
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
        "date": 1779736806702,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0229,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2851,
            "range": "±2.50%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4026,
            "range": "±6.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 5.39,
            "range": "±3.67%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1507,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0166,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1036,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.013,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0129,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4433,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0445,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1508,
            "range": "±2.16%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0097,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4777,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.04,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0512,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0575,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0563,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.8053,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8141,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8156,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.3882,
            "range": "±4.52%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.9554,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.0718,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0451,
            "range": "±1.45%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5942,
            "range": "±1.93%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.1342,
            "range": "±6.28%",
            "unit": "ms"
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
        "date": 1779737612220,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0224,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0015,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2932,
            "range": "±2.73%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4589,
            "range": "±6.67%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.9299,
            "range": "±2.52%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1498,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0167,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1056,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0125,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0125,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4523,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.045,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1549,
            "range": "±2.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0098,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.487,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0425,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0524,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0607,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0593,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.8028,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8548,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8469,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.0407,
            "range": "±4.86%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.4459,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 9.2712,
            "range": "±4.98%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0464,
            "range": "±1.51%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5855,
            "range": "±1.92%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.4356,
            "range": "±6.75%",
            "unit": "ms"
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
        "date": 1780008307982,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0023,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0011,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0225,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0012,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2432,
            "range": "±2.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4019,
            "range": "±15.10%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.619,
            "range": "±2.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.148,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0176,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.108,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.012,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.012,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4561,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0454,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0016,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1495,
            "range": "±2.02%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0099,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.475,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0433,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0518,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0585,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0566,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7474,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8115,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8134,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.119,
            "range": "±3.07%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.0348,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.0447,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0475,
            "range": "±1.60%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6328,
            "range": "±1.46%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.6825,
            "range": "±4.43%",
            "unit": "ms"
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
        "date": 1780606962236,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0238,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0016,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.3105,
            "range": "±2.95%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4648,
            "range": "±8.94%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.8851,
            "range": "±2.19%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1323,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0165,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0024,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0024,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1095,
            "range": "±5.57%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0118,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0118,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4372,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0434,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1426,
            "range": "±2.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0092,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4394,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0391,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0478,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0534,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0548,
            "range": "±1.02%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7019,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.7414,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7344,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.6777,
            "range": "±4.80%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.3258,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.2882,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0481,
            "range": "±1.77%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6332,
            "range": "±2.42%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.5989,
            "range": "±7.41%",
            "unit": "ms"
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
        "date": 1781541695736,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0237,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0017,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2695,
            "range": "±2.67%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.3451,
            "range": "±6.57%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7388,
            "range": "±2.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.132,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0164,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1034,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0118,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0118,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.433,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0434,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1425,
            "range": "±2.06%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4466,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0388,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0482,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0523,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0514,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7039,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.7392,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7418,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.8155,
            "range": "±4.72%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.3203,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.4167,
            "range": "±1.58%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.047,
            "range": "±1.53%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5885,
            "range": "±2.17%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.4509,
            "range": "±7.74%",
            "unit": "ms"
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
        "date": 1781689722348,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0237,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0016,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2694,
            "range": "±2.72%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.3644,
            "range": "±6.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 5.2265,
            "range": "±3.68%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.132,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0164,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1028,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0124,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0124,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4429,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.044,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1414,
            "range": "±2.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0097,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4464,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0395,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0478,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0529,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0519,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7015,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.7727,
            "range": "±1.20%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7375,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.1045,
            "range": "±6.25%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.5498,
            "range": "±2.31%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.4026,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0466,
            "range": "±1.48%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5944,
            "range": "±2.21%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.3698,
            "range": "±7.53%",
            "unit": "ms"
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
        "date": 1781689950332,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0228,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2844,
            "range": "±2.89%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4359,
            "range": "±6.80%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.8175,
            "range": "±2.37%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1453,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0183,
            "range": "±5.16%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1096,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0123,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0124,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4668,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0447,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1541,
            "range": "±2.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0099,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4775,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0429,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0524,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0589,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0577,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7699,
            "range": "±1.07%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8183,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.82,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.8397,
            "range": "±4.73%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.1256,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.1244,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0494,
            "range": "±1.30%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6278,
            "range": "±2.73%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.646,
            "range": "±6.97%",
            "unit": "ms"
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
        "date": 1781691009640,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0017,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0188,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2108,
            "range": "±2.68%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.0385,
            "range": "±6.10%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.7869,
            "range": "±2.49%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1048,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0147,
            "range": "±4.65%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0017,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0017,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.0786,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0094,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0093,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.3434,
            "range": "±0.85%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0347,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0012,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1093,
            "range": "±2.66%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0078,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3375,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0308,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0386,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0411,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0404,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.5396,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.5716,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.5707,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 6.0087,
            "range": "±3.34%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 5.7677,
            "range": "±1.28%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.7672,
            "range": "±1.24%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0362,
            "range": "±1.27%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4944,
            "range": "±1.93%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.0769,
            "range": "±6.49%",
            "unit": "ms"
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
        "date": 1782464980370,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0229,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2755,
            "range": "±2.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.3716,
            "range": "±6.03%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7754,
            "range": "±2.17%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1431,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0176,
            "range": "±4.75%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1012,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0129,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.013,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4354,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0454,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1593,
            "range": "±3.12%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.01,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4834,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.042,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0523,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0587,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0573,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7711,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8209,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8168,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.3763,
            "range": "±4.49%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.0728,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.0712,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0469,
            "range": "±1.34%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5956,
            "range": "±1.96%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.034,
            "range": "±6.25%",
            "unit": "ms"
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
        "date": 1782800814548,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0221,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2947,
            "range": "±2.83%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4475,
            "range": "±9.74%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.8207,
            "range": "±2.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.154,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0174,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1045,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0123,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0123,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4395,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0466,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0016,
            "range": "±1.50%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1429,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0103,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4888,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0436,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0519,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0584,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0582,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7609,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.826,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8392,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.3132,
            "range": "±4.04%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.1496,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.1925,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0455,
            "range": "±1.11%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6356,
            "range": "±2.57%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.2284,
            "range": "±8.06%",
            "unit": "ms"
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
        "date": 1782973566076,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0228,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2997,
            "range": "±3.03%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4552,
            "range": "±15.07%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7765,
            "range": "±2.14%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.15,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0165,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0024,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1045,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0124,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0124,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4434,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0451,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0016,
            "range": "±1.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1433,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0101,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4949,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0424,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0505,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0591,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0576,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7525,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8245,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8234,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.2263,
            "range": "±4.47%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.1592,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.1583,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0469,
            "range": "±1.46%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.604,
            "range": "±1.93%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.2664,
            "range": "±6.18%",
            "unit": "ms"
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
        "date": 1783669854712,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0229,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0015,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2951,
            "range": "±2.93%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.3701,
            "range": "±2.97%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 5.1349,
            "range": "±3.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1503,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0178,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0021,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1093,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0126,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0128,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4688,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0452,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1474,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0099,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4857,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0425,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0527,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0592,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0593,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7662,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8259,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8291,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.8672,
            "range": "±5.18%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.1923,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.3342,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0458,
            "range": "±1.60%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.617,
            "range": "±2.14%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.6458,
            "range": "±6.34%",
            "unit": "ms"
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
        "date": 1783949425848,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0011,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0265,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2887,
            "range": "±2.62%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4036,
            "range": "±7.08%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.867,
            "range": "±2.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1444,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0164,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.104,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0125,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0126,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4468,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0455,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0016,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1495,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0102,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4875,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0403,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0533,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0586,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0578,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7689,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8235,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8288,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.5824,
            "range": "±5.56%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.0747,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.1657,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0442,
            "range": "±1.45%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5817,
            "range": "±1.91%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.1543,
            "range": "±6.25%",
            "unit": "ms"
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
        "date": 1783951992554,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0228,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2852,
            "range": "±2.55%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.3046,
            "range": "±2.54%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7817,
            "range": "±1.72%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1521,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0161,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0025,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.108,
            "range": "±4.59%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0124,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0123,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4342,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0448,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1451,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0098,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4833,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0415,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0506,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0602,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0591,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7959,
            "range": "±0.94%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8422,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8421,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.528,
            "range": "±3.86%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.3675,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.4166,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0446,
            "range": "±1.40%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5656,
            "range": "±1.94%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.0817,
            "range": "±6.29%",
            "unit": "ms"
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
        "date": 1785242568770,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0228,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2933,
            "range": "±2.58%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4471,
            "range": "±6.80%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.9303,
            "range": "±2.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1527,
            "range": "±1.96%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0174,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1089,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0126,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0126,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4587,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0458,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1484,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.01,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4922,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0422,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0539,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0608,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0596,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7839,
            "range": "±0.72%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8386,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.9721,
            "range": "±2.23%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.2985,
            "range": "±6.69%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.2901,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.3816,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0466,
            "range": "±1.49%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6038,
            "range": "±1.92%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.4539,
            "range": "±6.18%",
            "unit": "ms"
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
        "date": 1785588937242,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0233,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.7066,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.6842,
            "range": "±2.12%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0364,
            "range": "±2.15%",
            "unit": "ms"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 15.1001,
            "range": "±7.75%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2907,
            "range": "±2.66%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4236,
            "range": "±6.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 5.0121,
            "range": "±2.43%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1472,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0164,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0024,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1049,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0126,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0126,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4398,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.045,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1533,
            "range": "±2.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0097,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4881,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0405,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0531,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.06,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0599,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.757,
            "range": "±1.14%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8384,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8299,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.643,
            "range": "±4.30%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.259,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.2941,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0501,
            "range": "±3.37%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5753,
            "range": "±1.97%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.3409,
            "range": "±6.62%",
            "unit": "ms"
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
        "date": 1785596715078,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0233,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.7066,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.6842,
            "range": "±2.12%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0364,
            "range": "±2.15%",
            "unit": "ms"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 15.1001,
            "range": "±7.75%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2907,
            "range": "±2.66%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4236,
            "range": "±6.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 5.0121,
            "range": "±2.43%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1472,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0164,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0024,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1049,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0126,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0126,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4398,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.045,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1533,
            "range": "±2.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0097,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4881,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0405,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0531,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.06,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0599,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.757,
            "range": "±1.14%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8384,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8299,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.643,
            "range": "±4.30%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.259,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.2941,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0501,
            "range": "±3.37%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5753,
            "range": "±1.97%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.3409,
            "range": "±6.62%",
            "unit": "ms"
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
        "date": 1785613350705,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±1.39%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0226,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.7358,
            "range": "±1.91%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.8754,
            "range": "±2.31%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0363,
            "range": "±2.34%",
            "unit": "ms"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 15.7453,
            "range": "±10.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2921,
            "range": "±2.73%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4056,
            "range": "±6.15%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.8825,
            "range": "±2.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1647,
            "range": "±0.94%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0185,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1285,
            "range": "±4.33%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0123,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0122,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4963,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0447,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1529,
            "range": "±1.99%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0097,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4889,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0414,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0528,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.06,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0585,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7614,
            "range": "±1.04%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8337,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8315,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.2394,
            "range": "±4.09%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.2172,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.5133,
            "range": "±2.79%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0442,
            "range": "±1.41%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5755,
            "range": "±1.99%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.1301,
            "range": "±6.41%",
            "unit": "ms"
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
        "date": 1785614512445,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±1.39%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0226,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.7358,
            "range": "±1.91%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.8754,
            "range": "±2.31%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0363,
            "range": "±2.34%",
            "unit": "ms"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 15.7453,
            "range": "±10.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2921,
            "range": "±2.73%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4056,
            "range": "±6.15%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.8825,
            "range": "±2.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1647,
            "range": "±0.94%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0185,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0022,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1285,
            "range": "±4.33%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0123,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0122,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4963,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0447,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0015,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1529,
            "range": "±1.99%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0097,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4889,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0414,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0528,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.06,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0585,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7614,
            "range": "±1.04%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8337,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8315,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.2394,
            "range": "±4.09%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.2172,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.5133,
            "range": "±2.79%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0442,
            "range": "±1.41%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5755,
            "range": "±1.99%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.1301,
            "range": "±6.41%",
            "unit": "ms"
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
        "date": 1785934256760,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0229,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0015,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.6333,
            "range": "±1.80%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.755,
            "range": "±2.80%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0363,
            "range": "±2.09%",
            "unit": "ms"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 14.932,
            "range": "±8.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2911,
            "range": "±2.60%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.3948,
            "range": "±6.91%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.718,
            "range": "±2.00%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1416,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0175,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1165,
            "range": "±5.19%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0125,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0126,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4643,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0523,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1741,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.5437,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0405,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0526,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0595,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.058,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7788,
            "range": "±0.98%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8165,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8115,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.3831,
            "range": "±4.35%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.1608,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.0656,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0487,
            "range": "±3.43%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5606,
            "range": "±1.87%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.0308,
            "range": "±6.54%",
            "unit": "ms"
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
        "date": 1785937205173,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0238,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0018,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.4062,
            "range": "±1.69%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.4926,
            "range": "±2.13%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0407,
            "range": "±2.41%",
            "unit": "ms"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 13.0809,
            "range": "±9.95%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2815,
            "range": "±2.60%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.4065,
            "range": "±14.66%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.6444,
            "range": "±1.94%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1331,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0159,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0023,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.101,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0122,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0122,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4342,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0431,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1404,
            "range": "±2.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.009,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4418,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0375,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.049,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0543,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0533,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.732,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.764,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.757,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.8329,
            "range": "±4.18%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.5432,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.5564,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.046,
            "range": "±1.56%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5905,
            "range": "±2.36%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.3958,
            "range": "±7.49%",
            "unit": "ms"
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
        "date": 1786022628769,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0018,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0186,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0015,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.0527,
            "range": "±1.66%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 1.9701,
            "range": "±2.37%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0316,
            "range": "±1.92%",
            "unit": "ms"
          },
          {
            "name": "preBuildTreeIndex-HEAD-cold",
            "value": 10.5952,
            "range": "±10.97%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.211,
            "range": "±2.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.025,
            "range": "±5.94%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.6936,
            "range": "±2.48%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1046,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0002,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0002,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0132,
            "range": "±4.73%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0018,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0018,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.0788,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0092,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0092,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.3351,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0336,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0011,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1041,
            "range": "±1.88%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0071,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3395,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0298,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0395,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0415,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0408,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.5487,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.568,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.5677,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 5.8469,
            "range": "±3.09%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 5.708,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.6404,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0363,
            "range": "±1.31%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4715,
            "range": "±1.96%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.6424,
            "range": "±6.74%",
            "unit": "ms"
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
        "date": 1786984186356,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0238,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0016,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.0946,
            "range": "±1.64%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.3524,
            "range": "±2.32%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0411,
            "range": "±2.01%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 10.6098,
            "range": "±8.93%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2684,
            "range": "±1.70%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.1471,
            "range": "±1.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.3813,
            "range": "±0.96%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1278,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0004,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0169,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0023,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0022,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1008,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0124,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0132,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4445,
            "range": "±0.99%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0423,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1415,
            "range": "±2.30%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0092,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4295,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0375,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0479,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0541,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0529,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7591,
            "range": "±1.68%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8476,
            "range": "±1.32%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7691,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.6441,
            "range": "±4.84%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.6974,
            "range": "±1.85%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.5786,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0453,
            "range": "±1.54%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5816,
            "range": "±2.20%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.1416,
            "range": "±7.38%",
            "unit": "ms"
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
        "date": 1787578568731,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0226,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.6731,
            "range": "±4.56%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 3.2378,
            "range": "±2.95%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0387,
            "range": "±2.05%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 14.989,
            "range": "±10.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.3112,
            "range": "±3.09%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.2445,
            "range": "±1.60%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.6296,
            "range": "±1.02%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1439,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0174,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0027,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0029,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1091,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0153,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0152,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4677,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0449,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1493,
            "range": "±2.08%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4806,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0394,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.053,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0613,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0608,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7906,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8524,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8492,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.707,
            "range": "±4.36%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.4107,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.4458,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0533,
            "range": "±3.28%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5882,
            "range": "±1.98%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.1232,
            "range": "±6.44%",
            "unit": "ms"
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
        "date": 1788077845552,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0011,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0224,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.7746,
            "range": "±6.66%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 3.2365,
            "range": "±2.42%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0409,
            "range": "±1.95%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 13.9329,
            "range": "±7.57%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2973,
            "range": "±2.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.3153,
            "range": "±7.14%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.538,
            "range": "±1.71%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1424,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0003,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0003,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0162,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0021,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0021,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.0997,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0121,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0121,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.4276,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0464,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1515,
            "range": "±1.68%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0097,
            "range": "±2.08%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4808,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0394,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0533,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0598,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.058,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7733,
            "range": "±0.92%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.816,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8184,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.2105,
            "range": "±4.36%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.0931,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.0887,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0487,
            "range": "±3.30%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5742,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.1037,
            "range": "±6.03%",
            "unit": "ms"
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
        "date": 1788423458376,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.9556,
            "range": "±1.99%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 4.5064,
            "range": "±4.47%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 4.9814,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.5419,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.3381,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.8517,
            "range": "±1.91%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0011,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0211,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.2471,
            "range": "±2.69%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.8172,
            "range": "±2.33%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.039,
            "range": "±3.77%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 10.2284,
            "range": "±9.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2049,
            "range": "±2.87%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.0282,
            "range": "±1.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.8712,
            "range": "±1.14%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1423,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.001,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0011,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0198,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0072,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0072,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1248,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0333,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.033,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.5181,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0437,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1387,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0085,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4455,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0371,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0464,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0523,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0516,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7068,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.723,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7204,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.2768,
            "range": "±2.98%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.1523,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.1398,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0438,
            "range": "±2.93%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5281,
            "range": "±1.58%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.2407,
            "range": "±4.52%",
            "unit": "ms"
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
        "date": 1788532185101,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.2338,
            "range": "±1.46%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 6.4822,
            "range": "±6.70%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.3282,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.7884,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.6871,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.8148,
            "range": "±4.22%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.022,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.5727,
            "range": "±1.52%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 3.2928,
            "range": "±1.43%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0383,
            "range": "±1.46%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 14.6329,
            "range": "±5.87%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2681,
            "range": "±1.12%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.2128,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.693,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 41.7509,
            "range": "±1.09%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 230.5337,
            "range": "±1.24%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1481,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0012,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0012,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0223,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0085,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0085,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1427,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0399,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0415,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.5976,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0469,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0013,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1523,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0093,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.526,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0394,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0515,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0584,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0575,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7605,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8343,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8308,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.9828,
            "range": "±1.05%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.2843,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.2635,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0431,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5674,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.8525,
            "range": "±0.85%",
            "unit": "ms"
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
        "date": 1788625774692,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.1978,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 4.8747,
            "range": "±1.77%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.326,
            "range": "±1.35%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.839,
            "range": "±1.11%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.631,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.1507,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0023,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0012,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0227,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.2156,
            "range": "±1.41%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.7497,
            "range": "±1.39%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0401,
            "range": "±1.53%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 11.6725,
            "range": "±6.80%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2257,
            "range": "±0.73%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.1633,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7109,
            "range": "±2.49%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 40.8157,
            "range": "±2.59%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 226.2764,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1512,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0011,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.001,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0213,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0079,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0078,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1325,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0372,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0369,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.5546,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0471,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0029,
            "range": "±14.87%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1392,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0124,
            "range": "±7.90%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4711,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0482,
            "range": "±5.67%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 26.8797,
            "range": "±5.43%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 140.4583,
            "range": "±1.49%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0517,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0598,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0588,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.764,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8338,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8307,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.9649,
            "range": "±1.00%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.2227,
            "range": "±0.88%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.3254,
            "range": "±1.65%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0507,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.71,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 7.3421,
            "range": "±2.12%",
            "unit": "ms"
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
        "date": 1788646945510,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.5802,
            "range": "±3.35%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.2601,
            "range": "±4.42%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.2497,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.6845,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.6123,
            "range": "±1.12%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.6226,
            "range": "±3.96%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0227,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "parseRev-HEAD~20-and-HEAD",
            "value": 1.6214,
            "range": "±1.31%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 3.2597,
            "range": "±1.17%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0372,
            "range": "±1.36%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 14.4554,
            "range": "±6.01%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2627,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.2141,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7399,
            "range": "±1.46%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 41.9624,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 227.0912,
            "range": "±1.08%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1528,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0011,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0011,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0226,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0081,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0081,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1462,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0386,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0384,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.6105,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.046,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0028,
            "range": "±15.16%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1491,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0123,
            "range": "±7.87%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.5137,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0463,
            "range": "±4.93%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 31.5575,
            "range": "±3.90%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 160.2868,
            "range": "±1.49%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0527,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0582,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0575,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7566,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8259,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8118,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.7462,
            "range": "±0.96%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.2013,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.0515,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0429,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5708,
            "range": "±0.88%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.7734,
            "range": "±0.84%",
            "unit": "ms"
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
        "date": 1788716244061,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.2429,
            "range": "±1.35%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.4799,
            "range": "±4.51%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.3529,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.8829,
            "range": "±1.27%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.7079,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.8112,
            "range": "±3.92%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0224,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-HEAD~20-and-HEAD",
            "value": 1.638,
            "range": "±1.36%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.9793,
            "range": "±1.22%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.0376,
            "range": "±1.33%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 14.347,
            "range": "±5.98%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2645,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.2358,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.8922,
            "range": "±2.07%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 41.4559,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 226.2145,
            "range": "±1.04%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1552,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0011,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0011,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0232,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0085,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0085,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1474,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0402,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0395,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.612,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.047,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0029,
            "range": "±16.00%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1502,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0122,
            "range": "±8.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.5277,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0451,
            "range": "±5.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 33.2974,
            "range": "±4.01%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 166.767,
            "range": "±1.49%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0513,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0594,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.059,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7666,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8467,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8485,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.9473,
            "range": "±0.97%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.3669,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.3707,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0429,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5809,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.9018,
            "range": "±0.85%",
            "unit": "ms"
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
        "date": 1788725267416,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.2505,
            "range": "±1.93%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.4957,
            "range": "±5.19%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.3778,
            "range": "±0.95%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.7216,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.5929,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.6953,
            "range": "±4.15%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.95%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0225,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-HEAD~20-and-HEAD",
            "value": 1.6469,
            "range": "±1.46%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-HEAD~20..HEAD",
            "value": 2.944,
            "range": "±1.36%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-HEAD~20-and-HEAD",
            "value": 0.04,
            "range": "±2.06%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-HEAD-cold",
            "value": 14.8451,
            "range": "±7.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2693,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.2373,
            "range": "±0.93%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.7073,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 42.361,
            "range": "±1.86%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 232.5178,
            "range": "±1.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1626,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-small",
            "value": 0.0011,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-small",
            "value": 0.0012,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-small",
            "value": 0.0222,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-medium",
            "value": 0.0081,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-medium",
            "value": 0.0083,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-medium",
            "value": 0.1449,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-large",
            "value": 0.0375,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "metadata-has-large",
            "value": 0.0379,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-large",
            "value": 0.6048,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0466,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1478,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.5208,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0401,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 33.1846,
            "range": "±5.12%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 167.8972,
            "range": "±1.58%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0524,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0605,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0595,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7615,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8371,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8353,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.1267,
            "range": "±1.74%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.3144,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.3255,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0426,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5635,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.7781,
            "range": "±0.93%",
            "unit": "ms"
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
        "date": 1788852883171,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.3084,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 2.9247,
            "range": "±3.41%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 2.9258,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 2.6197,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 2.5662,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 3.2101,
            "range": "±3.30%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0001,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0001,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0011,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0005,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0121,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0009,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 2.4343,
            "range": "±6.43%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 7.9765,
            "range": "±4.87%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 10.2448,
            "range": "±7.45%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 7.1647,
            "range": "±5.94%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1365,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.6607,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 2.6134,
            "range": "±0.90%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 24.211,
            "range": "±1.41%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 135.23,
            "range": "±1.67%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.0818,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.4905,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.8244,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.004,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0181,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0244,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1141,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.103,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.4766,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0249,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0018,
            "range": "±13.91%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0767,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0081,
            "range": "±8.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2622,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0302,
            "range": "±5.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 15.0634,
            "range": "±6.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 76.471,
            "range": "±3.54%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0263,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0304,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.029,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.3992,
            "range": "±0.92%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.4097,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.4086,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 4.244,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 4.1726,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 4.1116,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0225,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.3083,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 3.3464,
            "range": "±0.80%",
            "unit": "ms"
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
        "date": 1788905734619,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.3933,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 4.1554,
            "range": "±3.86%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 4.1681,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.7225,
            "range": "±0.75%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.592,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.6025,
            "range": "±4.43%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0017,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0187,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 3.715,
            "range": "±6.06%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 12.4645,
            "range": "±6.46%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 14.8238,
            "range": "±7.26%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 9.402,
            "range": "±3.16%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1855,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.9135,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.5816,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 31.2166,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 176.2489,
            "range": "±2.06%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1074,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.6568,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.1151,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0052,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0244,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0383,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1539,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1642,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.6467,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0347,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0022,
            "range": "±14.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1049,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±8.00%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3569,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0349,
            "range": "±5.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 20.1043,
            "range": "±5.66%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 100.2882,
            "range": "±1.73%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0362,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0429,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0412,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.5517,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.5952,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.5728,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 5.5812,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 5.893,
            "range": "±0.87%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.8003,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0323,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4351,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 4.6773,
            "range": "±0.64%",
            "unit": "ms"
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
        "date": 1788907231236,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.3658,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 4.3547,
            "range": "±3.61%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 4.5723,
            "range": "±0.88%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.9174,
            "range": "±0.73%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.891,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.7318,
            "range": "±3.70%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.002,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0195,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0009,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 3.475,
            "range": "±4.12%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 12.9939,
            "range": "±4.38%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 15.068,
            "range": "±4.77%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 10.5465,
            "range": "±3.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1884,
            "range": "±3.09%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.9594,
            "range": "±2.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.8355,
            "range": "±3.50%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 32.1078,
            "range": "±1.31%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 177.6051,
            "range": "±1.21%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1201,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.6439,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.0622,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0058,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0253,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0368,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1614,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1528,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.6741,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0357,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0025,
            "range": "±13.00%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1157,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.01,
            "range": "±7.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4008,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0404,
            "range": "±5.09%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 21.6697,
            "range": "±5.54%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 108.0864,
            "range": "±1.64%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0402,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0446,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0439,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.586,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.6269,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.6289,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 6.3364,
            "range": "±1.32%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 6.3984,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 6.3904,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0335,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4371,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 4.5709,
            "range": "±0.91%",
            "unit": "ms"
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
        "date": 1789327040808,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.9828,
            "range": "±0.90%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 4.4217,
            "range": "±0.85%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.2253,
            "range": "±0.72%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.6937,
            "range": "±0.91%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.4213,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.8387,
            "range": "±0.75%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0011,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0222,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 3.5129,
            "range": "±5.93%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 13.7181,
            "range": "±4.62%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 15.6375,
            "range": "±4.90%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 11.5977,
            "range": "±4.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1956,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.0647,
            "range": "±0.99%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.0532,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 38.0166,
            "range": "±0.88%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 212.3161,
            "range": "±1.20%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1501,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.7382,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.2931,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0064,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0283,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0498,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1807,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.2044,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.7361,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0447,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0029,
            "range": "±14.76%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1318,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0115,
            "range": "±8.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4474,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0447,
            "range": "±5.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 24.1638,
            "range": "±6.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 116.4912,
            "range": "±2.08%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.049,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0541,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0536,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7341,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.7452,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7511,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.005,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.475,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.4377,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0383,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6051,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.6372,
            "range": "±0.95%",
            "unit": "ms"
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
        "date": 1789407280514,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.2382,
            "range": "±1.26%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 4.6467,
            "range": "±1.20%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.1836,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.5644,
            "range": "±1.00%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.5058,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.9171,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0011,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.022,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 3.762,
            "range": "±4.05%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 15.6865,
            "range": "±9.33%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 16.8802,
            "range": "±6.65%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 12.1645,
            "range": "±3.66%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1942,
            "range": "±0.87%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.0622,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.0709,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 37.5261,
            "range": "±2.12%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 210.4063,
            "range": "±1.21%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1543,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.7498,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.3247,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0067,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0301,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0423,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1852,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1761,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.7605,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0453,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0029,
            "range": "±15.02%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1331,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0118,
            "range": "±8.72%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.4509,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0452,
            "range": "±6.04%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 24.8121,
            "range": "±5.71%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 122.8625,
            "range": "±1.89%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0502,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0569,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0554,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7544,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.793,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7957,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.2735,
            "range": "±0.98%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.8461,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.8656,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0479,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6888,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 7.0648,
            "range": "±1.69%",
            "unit": "ms"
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
        "date": 1789419524162,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.1939,
            "range": "±0.97%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.2856,
            "range": "±4.05%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.3697,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.774,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.6136,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.7562,
            "range": "±4.28%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0235,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0016,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0.0001,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 4.2641,
            "range": "±3.28%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 15.8707,
            "range": "±6.79%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 18.1062,
            "range": "±6.66%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 12.6957,
            "range": "±5.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2673,
            "range": "±1.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.1604,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.6737,
            "range": "±2.30%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 40.0711,
            "range": "±1.38%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 217.6632,
            "range": "±1.07%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1308,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.8385,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.4273,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0066,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0312,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0428,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1975,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.177,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.8174,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0401,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0029,
            "range": "±15.91%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1088,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0118,
            "range": "±8.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3492,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0446,
            "range": "±5.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 23.5658,
            "range": "±5.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 115.0788,
            "range": "±1.85%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0471,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0537,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0532,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7034,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.7611,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7646,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.1755,
            "range": "±0.86%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.4522,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.5538,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0422,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5502,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.7841,
            "range": "±0.60%",
            "unit": "ms"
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
        "date": 1789463296943,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.0762,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 3.6842,
            "range": "±3.12%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.8548,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.591,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.2729,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.0741,
            "range": "±3.33%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0018,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0182,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0008,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 3.237,
            "range": "±5.27%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 11.9163,
            "range": "±3.67%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 15.8902,
            "range": "±8.25%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 11.5198,
            "range": "±7.85%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1485,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.8351,
            "range": "±1.05%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.1509,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 28.6002,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 157.3987,
            "range": "±1.12%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1147,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.6305,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.0504,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0056,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0226,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0414,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1399,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1714,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5794,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0308,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.002,
            "range": "±11.06%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0873,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.009,
            "range": "±6.04%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2816,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0361,
            "range": "±4.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 19.2155,
            "range": "±5.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 90.5698,
            "range": "±2.01%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 141.7254,
            "range": "±2.52%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 156.0398,
            "range": "±2.79%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0376,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0422,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0417,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.5532,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.5998,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.598,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 5.6792,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 5.9568,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.9266,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.032,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4161,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 4.2454,
            "range": "±0.79%",
            "unit": "ms"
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
        "date": 1789680117877,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.839,
            "range": "±0.94%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.2638,
            "range": "±4.65%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.0648,
            "range": "±0.85%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.6685,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.5864,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.6446,
            "range": "±4.09%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0223,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 5.0875,
            "range": "±3.84%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 20.8396,
            "range": "±6.45%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 21.9069,
            "range": "±4.37%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 15.3467,
            "range": "±3.84%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2609,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.2212,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.8966,
            "range": "±2.32%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 41.5104,
            "range": "±1.04%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 228.8281,
            "range": "±1.09%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1465,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.8869,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.4603,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.007,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0335,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.044,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.2072,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1859,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.8659,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0407,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0026,
            "range": "±14.72%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1215,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0121,
            "range": "±8.06%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3897,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0459,
            "range": "±5.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 31.1565,
            "range": "±4.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 151.4566,
            "range": "±2.00%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 202.7102,
            "range": "±2.90%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 219.8104,
            "range": "±2.03%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0512,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0603,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0593,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7801,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8498,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8498,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.2174,
            "range": "±1.70%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.4391,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.5351,
            "range": "±1.26%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0433,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5763,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.7739,
            "range": "±0.81%",
            "unit": "ms"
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
        "date": 1789737129901,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.9037,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.3913,
            "range": "±4.58%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.1253,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.8127,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.669,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.7164,
            "range": "±4.10%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0228,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 5.3408,
            "range": "±2.81%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 20.4303,
            "range": "±5.09%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 21.648,
            "range": "±4.52%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 15.6802,
            "range": "±3.78%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2565,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.211,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 4.6398,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 41.8043,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 226.84,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1487,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.8827,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.4739,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0072,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0336,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0526,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.2025,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.2259,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.8427,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0415,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.003,
            "range": "±16.10%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1184,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0121,
            "range": "±8.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3789,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0465,
            "range": "±5.45%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 31.9588,
            "range": "±4.56%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 154.7036,
            "range": "±1.68%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 210.2535,
            "range": "±3.06%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 225.5116,
            "range": "±2.95%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0523,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.061,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0589,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7621,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8366,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8245,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.7414,
            "range": "±0.90%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.3207,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.1916,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0423,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5779,
            "range": "±0.72%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.843,
            "range": "±0.89%",
            "unit": "ms"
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
        "date": 1790356116194,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 1.7205,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 2.4573,
            "range": "±1.00%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 2.834,
            "range": "±1.14%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 2.399,
            "range": "±1.12%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 2.4016,
            "range": "±1.03%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 2.7689,
            "range": "±1.08%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0017,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0173,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0012,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 3.3755,
            "range": "±5.60%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 12.206,
            "range": "±5.68%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 15.8643,
            "range": "±5.14%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 11.2244,
            "range": "±4.50%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.133,
            "range": "±4.01%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.7165,
            "range": "±4.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 2.8529,
            "range": "±4.56%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 21.7751,
            "range": "±2.65%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 132.0966,
            "range": "±1.92%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1151,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.3985,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.6597,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0049,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0145,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0307,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.0892,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1286,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.3637,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0307,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0011,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0711,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0073,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2153,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0292,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 34.5782,
            "range": "±20.76%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 103.4964,
            "range": "±6.75%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 139.8576,
            "range": "±2.79%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 150.0527,
            "range": "±3.82%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0541,
            "range": "±8.09%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0598,
            "range": "±8.78%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0621,
            "range": "±9.43%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7113,
            "range": "±9.04%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.828,
            "range": "±9.09%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8073,
            "range": "±9.08%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.5334,
            "range": "±8.29%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.3545,
            "range": "±10.33%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.0371,
            "range": "±9.01%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0269,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5459,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.1563,
            "range": "±1.77%",
            "unit": "ms"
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
        "date": 1790769222419,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 1.9385,
            "range": "±1.70%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 2.6651,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 2.956,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 2.7741,
            "range": "±1.75%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 2.6534,
            "range": "±0.72%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 3.1373,
            "range": "±0.90%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0017,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.019,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 3.2975,
            "range": "±5.19%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 12.9542,
            "range": "±8.91%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 14.2046,
            "range": "±5.53%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 9.6776,
            "range": "±2.79%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1689,
            "range": "±3.59%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.8365,
            "range": "±4.08%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.1034,
            "range": "±4.03%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 25.8784,
            "range": "±3.18%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 148.1643,
            "range": "±1.69%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1062,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.4145,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.7368,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.005,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0161,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0316,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1032,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.133,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.4293,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0303,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0024,
            "range": "±14.92%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0832,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±8.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2495,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0358,
            "range": "±5.58%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 25.659,
            "range": "±25.54%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 102.4744,
            "range": "±4.31%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 143.1079,
            "range": "±2.10%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 160.6978,
            "range": "±3.30%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0548,
            "range": "±8.01%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0623,
            "range": "±8.95%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0622,
            "range": "±9.01%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.746,
            "range": "±8.47%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8133,
            "range": "±9.53%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8145,
            "range": "±9.36%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.6608,
            "range": "±8.40%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.0977,
            "range": "±10.22%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.1072,
            "range": "±10.71%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0323,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4419,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 4.5495,
            "range": "±0.71%",
            "unit": "ms"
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
        "date": 1790775068380,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.4249,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 3.5464,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.8694,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.6659,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.5141,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.0379,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.022,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 4.8181,
            "range": "±4.04%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 20.0995,
            "range": "±6.66%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 20.9276,
            "range": "±2.90%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 15.3886,
            "range": "±5.65%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1974,
            "range": "±0.72%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.9106,
            "range": "±0.96%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.4074,
            "range": "±1.28%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 31.507,
            "range": "±0.96%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 176.2335,
            "range": "±1.37%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1437,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.5923,
            "range": "±0.94%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.9694,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0067,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0214,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0439,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1374,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1909,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5659,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0401,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0013,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.111,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3459,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0399,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 28.5446,
            "range": "±5.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 139.9763,
            "range": "±1.66%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 161.9444,
            "range": "±3.57%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 182.9697,
            "range": "±5.43%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.075,
            "range": "±7.96%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.085,
            "range": "±7.73%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.085,
            "range": "±8.03%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.9899,
            "range": "±7.63%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1.0923,
            "range": "±7.89%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1.1021,
            "range": "±8.05%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.9541,
            "range": "±8.21%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 10.7899,
            "range": "±8.00%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 10.6873,
            "range": "±8.22%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0409,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5474,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.5704,
            "range": "±0.83%",
            "unit": "ms"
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
        "date": 1791358044920,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.4543,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 3.5211,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.8973,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.5799,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.486,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.0185,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.73%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0223,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0014,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 5.0347,
            "range": "±4.77%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 20.9316,
            "range": "±5.87%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 21.9059,
            "range": "±4.40%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 15.6012,
            "range": "±4.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2063,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.9287,
            "range": "±0.90%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.4635,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 31.6147,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 180.213,
            "range": "±1.50%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1498,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.6081,
            "range": "±0.96%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.9591,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0069,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0216,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0443,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1374,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1876,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5656,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0412,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0013,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.1108,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3492,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0407,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 29.4885,
            "range": "±4.63%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 146.4951,
            "range": "±1.69%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 165.508,
            "range": "±1.98%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 185.7534,
            "range": "±2.59%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0778,
            "range": "±8.66%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0857,
            "range": "±8.81%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0852,
            "range": "±8.79%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.9798,
            "range": "±8.28%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1.0853,
            "range": "±8.50%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1.0736,
            "range": "±8.21%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 10.5149,
            "range": "±9.55%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 11.0991,
            "range": "±8.80%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 10.8869,
            "range": "±8.72%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0407,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5558,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.7058,
            "range": "±0.83%",
            "unit": "ms"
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
        "date": 1791359521395,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.0665,
            "range": "±1.22%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 2.754,
            "range": "±1.27%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.0842,
            "range": "±1.42%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 2.7858,
            "range": "±1.27%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 2.8624,
            "range": "±1.39%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 3.3653,
            "range": "±1.14%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.002,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0202,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 3.87,
            "range": "±6.05%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 13.5162,
            "range": "±4.28%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 16.6286,
            "range": "±4.50%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 12.2137,
            "range": "±6.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.127,
            "range": "±0.75%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.7175,
            "range": "±0.96%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 2.877,
            "range": "±1.54%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 24.6132,
            "range": "±2.42%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 147.7895,
            "range": "±1.90%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1337,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.4716,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.7317,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0055,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0176,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0367,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1024,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1507,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.4156,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0343,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0012,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0858,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0085,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.263,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0346,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 22.4856,
            "range": "±6.48%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 108.983,
            "range": "±2.09%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 154.6357,
            "range": "±2.04%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 162.7628,
            "range": "±2.83%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0628,
            "range": "±8.84%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0708,
            "range": "±9.14%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0699,
            "range": "±9.29%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.8347,
            "range": "±9.27%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.9144,
            "range": "±9.84%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.9087,
            "range": "±9.94%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.5555,
            "range": "±9.36%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 9.4737,
            "range": "±10.21%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 9.1518,
            "range": "±9.38%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.031,
            "range": "±0.85%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4981,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.197,
            "range": "±1.05%",
            "unit": "ms"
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
        "date": 1791728915631,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.3579,
            "range": "±1.02%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 3.4282,
            "range": "±1.18%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.8135,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.6595,
            "range": "±2.18%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.4094,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 3.8735,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0011,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.022,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0012,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 4.2074,
            "range": "±6.88%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 14.7931,
            "range": "±6.08%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 17.038,
            "range": "±5.81%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 12.1794,
            "range": "±5.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1679,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.8869,
            "range": "±0.95%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.3147,
            "range": "±1.00%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 30.8159,
            "range": "±1.85%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 176.3303,
            "range": "±1.62%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1461,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.5636,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.9307,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0063,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0217,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0401,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1366,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1675,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5562,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0119,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0014,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0749,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0093,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2894,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0405,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 23.5258,
            "range": "±5.05%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 118.013,
            "range": "±1.67%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0006,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 93.1334,
            "range": "±1.05%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 91.4066,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 53.717,
            "range": "±4.05%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 25.0913,
            "range": "±4.43%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 66.6385,
            "range": "±1.07%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 100.4599,
            "range": "±2.71%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 166.2305,
            "range": "±2.29%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 183.8744,
            "range": "±3.67%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0759,
            "range": "±7.69%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0852,
            "range": "±7.84%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0844,
            "range": "±8.15%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.9781,
            "range": "±7.69%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1.096,
            "range": "±7.86%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1.1083,
            "range": "±8.19%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.8179,
            "range": "±8.18%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 10.9024,
            "range": "±9.81%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 10.6287,
            "range": "±9.30%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0449,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.6559,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 6.8055,
            "range": "±1.02%",
            "unit": "ms"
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
        "date": 1791738115331,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.4557,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 3.6164,
            "range": "±0.86%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.8785,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.5514,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.5594,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.0468,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0216,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 4.9582,
            "range": "±5.55%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 19.1075,
            "range": "±5.52%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 21.3058,
            "range": "±4.24%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 15.1743,
            "range": "±2.75%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2143,
            "range": "±3.43%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 1.0332,
            "range": "±4.15%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.5726,
            "range": "±3.15%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 32.3585,
            "range": "±1.74%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 179.9874,
            "range": "±1.56%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1495,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.5932,
            "range": "±0.91%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.9592,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0067,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0216,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0427,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1386,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1782,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5651,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0125,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0013,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0816,
            "range": "±0.72%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0093,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3138,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0416,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 29.8849,
            "range": "±4.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 147.355,
            "range": "±2.27%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0005,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 92.7409,
            "range": "±1.18%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 92.4178,
            "range": "±1.50%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 53.6055,
            "range": "±3.29%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 25.3409,
            "range": "±4.23%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 65.8286,
            "range": "±1.67%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 100.6057,
            "range": "±2.59%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 168.7034,
            "range": "±2.77%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 190.4787,
            "range": "±3.80%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 13.8726,
            "range": "±2.06%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 68.9082,
            "range": "±2.26%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0784,
            "range": "±8.05%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0856,
            "range": "±8.03%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0822,
            "range": "±7.88%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.9908,
            "range": "±8.05%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1.1178,
            "range": "±8.63%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1.0969,
            "range": "±8.31%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.9415,
            "range": "±8.20%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 10.8706,
            "range": "±8.82%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 11.202,
            "range": "±9.27%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0405,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5417,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.4688,
            "range": "±0.84%",
            "unit": "ms"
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
        "date": 1791755105766,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.4558,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 3.5276,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.8563,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.5413,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.49,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.0267,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.73%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0224,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 4.9359,
            "range": "±5.67%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 20.5283,
            "range": "±6.82%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 21.6928,
            "range": "±3.80%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 15.2698,
            "range": "±2.87%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.186,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.8454,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.219,
            "range": "±0.97%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 31.8312,
            "range": "±0.92%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 178.7143,
            "range": "±1.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1502,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.5796,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.9695,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0069,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0216,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0433,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.138,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1843,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5677,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0131,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0012,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0816,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0094,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3129,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0408,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 30.005,
            "range": "±5.07%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 144.9276,
            "range": "±1.47%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0005,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 94.3438,
            "range": "±2.05%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 91.3647,
            "range": "±1.18%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 52.0074,
            "range": "±3.03%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 25.13,
            "range": "±4.48%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 66.692,
            "range": "±2.28%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 99.4776,
            "range": "±2.31%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 166.7253,
            "range": "±2.55%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 188.6315,
            "range": "±3.89%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 14.5324,
            "range": "±2.27%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 72.2245,
            "range": "±2.50%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 16.6118,
            "range": "±1.47%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 34.9568,
            "range": "±2.88%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0773,
            "range": "±8.01%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.085,
            "range": "±7.99%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0833,
            "range": "±8.07%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 1.0146,
            "range": "±8.14%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1.09,
            "range": "±8.21%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1.0913,
            "range": "±8.23%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.9685,
            "range": "±8.35%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 10.7638,
            "range": "±8.37%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 10.7197,
            "range": "±8.25%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.04,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5435,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.5229,
            "range": "±0.88%",
            "unit": "ms"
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
        "date": 1792392213566,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.4736,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 3.552,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.8692,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.6145,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.5503,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.087,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0229,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 5.3386,
            "range": "±5.61%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 19.6898,
            "range": "±5.16%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 21.9185,
            "range": "±4.40%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 15.4776,
            "range": "±2.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1861,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.8477,
            "range": "±0.90%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.1971,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 31.3786,
            "range": "±0.93%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 175.6342,
            "range": "±1.50%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.146,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.5839,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.9768,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0067,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0216,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.044,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1373,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1888,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5758,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0132,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0013,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.084,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3238,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0414,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 28.8186,
            "range": "±5.48%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 141.4235,
            "range": "±1.78%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0005,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 95.7329,
            "range": "±1.32%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 92.7301,
            "range": "±1.11%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 52.5785,
            "range": "±2.92%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 25.9728,
            "range": "±4.70%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 65.8392,
            "range": "±1.59%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 98.4841,
            "range": "±2.80%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 176.2803,
            "range": "±3.11%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 180.4385,
            "range": "±4.00%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 14.5188,
            "range": "±2.19%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 70.4604,
            "range": "±1.69%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 16.5027,
            "range": "±1.58%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 34.1679,
            "range": "±2.72%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0773,
            "range": "±8.19%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0845,
            "range": "±7.94%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0842,
            "range": "±8.28%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.999,
            "range": "±8.20%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1.1165,
            "range": "±8.75%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1.1108,
            "range": "±8.36%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.9382,
            "range": "±8.03%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 10.9338,
            "range": "±9.44%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 10.7546,
            "range": "±9.28%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0409,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5465,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.612,
            "range": "±1.66%",
            "unit": "ms"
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
        "date": 1792429385944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.41,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 3.4592,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.8172,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.5374,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.4592,
            "range": "±0.86%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.0396,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.72%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.022,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0013,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 5.0644,
            "range": "±3.73%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 19.9677,
            "range": "±4.97%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 23.4772,
            "range": "±6.16%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 16.0035,
            "range": "±3.60%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1836,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.8501,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.1823,
            "range": "±0.86%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 31.4635,
            "range": "±1.65%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 177.1207,
            "range": "±1.57%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1497,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.5796,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.9464,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0068,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0213,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0431,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1366,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1831,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5611,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0127,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0013,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0808,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0096,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.313,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0406,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 28.7398,
            "range": "±4.64%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 140.2652,
            "range": "±1.30%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0005,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 89.6478,
            "range": "±1.97%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 87.9431,
            "range": "±1.65%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 53.4376,
            "range": "±3.94%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 25.3917,
            "range": "±4.14%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 64.9492,
            "range": "±2.08%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 98.1119,
            "range": "±2.10%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 160.0326,
            "range": "±2.79%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 177.1928,
            "range": "±3.45%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 13.953,
            "range": "±2.29%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 70.0466,
            "range": "±2.35%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 16.1334,
            "range": "±1.55%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 33.866,
            "range": "±2.69%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0764,
            "range": "±8.20%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0851,
            "range": "±8.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0824,
            "range": "±8.10%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.9761,
            "range": "±7.96%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1.0687,
            "range": "±8.14%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1.0585,
            "range": "±7.79%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 9.987,
            "range": "±9.55%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 10.5051,
            "range": "±8.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 10.9335,
            "range": "±8.84%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0405,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5422,
            "range": "±0.59%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.5602,
            "range": "±0.89%",
            "unit": "ms"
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
        "date": 1792655420180,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.5267,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 3.6233,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 3.9761,
            "range": "±0.75%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 3.6536,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 3.6199,
            "range": "±1.11%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.1463,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.86%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0023,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0229,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0015,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1.2443,
            "range": "±5.96%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 3.8649,
            "range": "±5.38%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 4.7411,
            "range": "±6.30%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 4.3325,
            "range": "±7.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2141,
            "range": "±2.78%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.9888,
            "range": "±3.10%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.8616,
            "range": "±3.47%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 32.8941,
            "range": "±1.33%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 191.921,
            "range": "±1.58%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1595,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.6094,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.9882,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0068,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.022,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0459,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1424,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1924,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5815,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0127,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0013,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0815,
            "range": "±2.10%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0097,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.312,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0406,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 13.2125,
            "range": "±9.01%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 72.6302,
            "range": "±2.54%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0006,
            "range": "±2.95%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 100.5518,
            "range": "±1.85%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 98.0133,
            "range": "±1.52%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 56.0401,
            "range": "±4.20%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 26.545,
            "range": "±4.28%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 68.1421,
            "range": "±0.91%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 100.0794,
            "range": "±2.35%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 179.2043,
            "range": "±2.92%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 206.5484,
            "range": "±3.59%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 14.7655,
            "range": "±2.36%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 76.798,
            "range": "±1.76%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 17.7003,
            "range": "±1.75%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 37.3203,
            "range": "±3.36%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0855,
            "range": "±9.77%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0861,
            "range": "±8.48%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0883,
            "range": "±9.54%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 1.0291,
            "range": "±8.75%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 1.1394,
            "range": "±9.10%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 1.1779,
            "range": "±10.62%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 10.9999,
            "range": "±9.82%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 11.5261,
            "range": "±11.14%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 11.3934,
            "range": "±11.74%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.041,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.5671,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.7612,
            "range": "±1.06%",
            "unit": "ms"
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
        "date": 1793734012981,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.8524,
            "range": "±9.15%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.4253,
            "range": "±0.88%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 6.2447,
            "range": "±16.45%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 5.6733,
            "range": "±10.24%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 5.2763,
            "range": "±8.48%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.2623,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.96%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0018,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0194,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0015,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.06%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 0.8765,
            "range": "±4.45%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 2.9554,
            "range": "±3.16%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 3.5253,
            "range": "±2.98%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 4.0324,
            "range": "±7.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1655,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.8023,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.1888,
            "range": "±0.97%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 43.6466,
            "range": "±8.00%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 212.9206,
            "range": "±2.29%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.0969,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.8159,
            "range": "±4.70%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.117,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0037,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0169,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0247,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1118,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1042,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.4697,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0098,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.001,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0675,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0055,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2602,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0222,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 17.4802,
            "range": "±35.07%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 62.1306,
            "range": "±4.49%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0005,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 83.2005,
            "range": "±1.11%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 82.5216,
            "range": "±2.10%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 56.0472,
            "range": "±2.33%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 26.2605,
            "range": "±2.30%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 63.8277,
            "range": "±2.08%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 77.1965,
            "range": "±3.41%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 160.5833,
            "range": "±2.48%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 176.5704,
            "range": "±2.83%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 11.8889,
            "range": "±1.59%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 65.4477,
            "range": "±1.68%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 14.9086,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 30.7562,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 3.4418,
            "range": "±1.16%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 6.7324,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0424,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0487,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0476,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.6014,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.6373,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.6401,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 6.5592,
            "range": "±1.71%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 6.3343,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 6.3721,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0307,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4016,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 4.3752,
            "range": "±1.28%",
            "unit": "ms"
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
        "date": 1793823867438,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.295,
            "range": "±9.83%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 6.0095,
            "range": "±1.25%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 7.0796,
            "range": "±19.26%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 5.9989,
            "range": "±11.52%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 5.8931,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 6.1755,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0225,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0015,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1.1726,
            "range": "±4.94%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 3.3764,
            "range": "±1.87%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 4.0593,
            "range": "±2.59%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 4.053,
            "range": "±5.53%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1939,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.9356,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.6903,
            "range": "±1.44%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 50.9923,
            "range": "±7.97%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 249.9881,
            "range": "±2.29%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1423,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.938,
            "range": "±5.03%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.269,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.005,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0204,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0355,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.136,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1627,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5687,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0129,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0011,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0859,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0065,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3376,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0282,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 13.4442,
            "range": "±9.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 66.7951,
            "range": "±4.38%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0005,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 96.324,
            "range": "±1.59%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 95.65,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 68.477,
            "range": "±2.10%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 31.7292,
            "range": "±3.43%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 71.9052,
            "range": "±1.92%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 90.1858,
            "range": "±2.66%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 171.7279,
            "range": "±2.71%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 190.7544,
            "range": "±2.70%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 13.4201,
            "range": "±1.25%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 73.731,
            "range": "±1.84%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 16.4838,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 35.9214,
            "range": "±3.68%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 4.724,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 9.392,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.057,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0651,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0637,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7957,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8488,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8488,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.4994,
            "range": "±1.75%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.4118,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.4603,
            "range": "±0.93%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0354,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4746,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.0282,
            "range": "±0.76%",
            "unit": "ms"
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
        "date": 1793828876228,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.4931,
            "range": "±5.08%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 6.4045,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 7.8324,
            "range": "±19.14%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 6.327,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 6.5051,
            "range": "±6.97%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 6.5154,
            "range": "±9.52%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.33%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0022,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.023,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0017,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1.0331,
            "range": "±4.48%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 3.3334,
            "range": "±2.00%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 3.909,
            "range": "±2.72%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 3.9066,
            "range": "±5.82%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2059,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.9736,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.7423,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 52.6382,
            "range": "±7.57%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 261.4954,
            "range": "±2.29%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1241,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.9733,
            "range": "±5.27%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.3193,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0045,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.02,
            "range": "±0.44%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0301,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1331,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1314,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5542,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0115,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0012,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0778,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0067,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3046,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.027,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 12.5022,
            "range": "±10.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 69.9771,
            "range": "±4.02%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0006,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 108.4971,
            "range": "±2.26%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 102.9049,
            "range": "±1.24%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 67.3458,
            "range": "±2.03%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 31.3764,
            "range": "±1.98%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 74.0654,
            "range": "±1.59%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 88.2395,
            "range": "±3.65%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 174.322,
            "range": "±3.03%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 195.559,
            "range": "±2.63%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 14.5262,
            "range": "±1.89%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 77.3248,
            "range": "±2.28%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 17.3652,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 37.6525,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 4.4505,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 8.8583,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0523,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0586,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0581,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7075,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.7552,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.7636,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 7.7116,
            "range": "±1.89%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 7.79,
            "range": "±2.81%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 7.5274,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0381,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4763,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.2415,
            "range": "±0.81%",
            "unit": "ms"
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
        "date": 1794301416995,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.1583,
            "range": "±8.49%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.6386,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 6.2185,
            "range": "±15.25%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 5.8421,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 5.5555,
            "range": "±6.11%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.2061,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.83%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±3.68%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0017,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0182,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0016,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 0.8099,
            "range": "±5.16%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 2.7956,
            "range": "±3.88%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 3.2378,
            "range": "±3.39%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 3.3129,
            "range": "±6.06%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1513,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.7477,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.0929,
            "range": "±0.98%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 46.3164,
            "range": "±7.10%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 225.2625,
            "range": "±2.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.0937,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.8136,
            "range": "±4.63%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.0537,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0036,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0158,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0229,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1054,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1008,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.4588,
            "range": "±1.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0092,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0011,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0612,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0053,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2379,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0215,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 17.581,
            "range": "±28.08%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 62.5955,
            "range": "±11.06%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0004,
            "range": "±2.26%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 90.6363,
            "range": "±2.39%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 90.4835,
            "range": "±1.55%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 52.3644,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 25.6085,
            "range": "±4.97%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 66.6286,
            "range": "±2.00%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 73.5442,
            "range": "±2.94%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 160.4237,
            "range": "±2.43%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 181.1121,
            "range": "±2.45%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 12.789,
            "range": "±1.96%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 65.8911,
            "range": "±2.09%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 15.959,
            "range": "±3.77%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 32.2582,
            "range": "±1.04%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 3.7888,
            "range": "±0.93%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 8.7666,
            "range": "±1.00%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0394,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0456,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0418,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.5732,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.5825,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.5826,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 6.5111,
            "range": "±1.85%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 5.8255,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.7557,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0297,
            "range": "±0.73%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.3836,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 4.0603,
            "range": "±0.76%",
            "unit": "ms"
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
        "date": 1794991203817,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.8844,
            "range": "±9.62%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 4.0288,
            "range": "±7.97%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.0423,
            "range": "±15.72%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.4601,
            "range": "±10.99%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.1856,
            "range": "±7.17%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.5684,
            "range": "±15.87%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±1.58%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0016,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0007,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0162,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0009,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 0.6469,
            "range": "±4.17%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 2.1863,
            "range": "±3.61%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 2.6571,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 2.8474,
            "range": "±3.82%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-500",
            "value": 3.1099,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 6.2418,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 2.531,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 5.0911,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.103,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.587,
            "range": "±0.70%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 2.2908,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 36.3771,
            "range": "±7.91%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 175.184,
            "range": "±2.42%",
            "unit": "ms"
          },
          {
            "name": "object-translation-25-children",
            "value": 4.2444,
            "range": "±0.97%",
            "unit": "ms"
          },
          {
            "name": "object-translation-50-children",
            "value": 8.1735,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.0928,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.6187,
            "range": "±4.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.8433,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0035,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0127,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0246,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.0822,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1096,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.3623,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0081,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0008,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0552,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0042,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2093,
            "range": "±0.13%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0175,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 7.3025,
            "range": "±7.60%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 43.0537,
            "range": "±6.07%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0003,
            "range": "±1.83%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 60.5735,
            "range": "±2.53%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 60.3563,
            "range": "±1.87%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 42.5236,
            "range": "±1.54%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 20.2136,
            "range": "±3.68%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 46.3503,
            "range": "±2.00%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 62.803,
            "range": "±3.59%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 115.2184,
            "range": "±3.15%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 129.7213,
            "range": "±2.91%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 8.8521,
            "range": "±4.89%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 45.4145,
            "range": "±3.53%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 10.6072,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 21.3419,
            "range": "±0.54%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 3.4073,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 6.4046,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0342,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0384,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0377,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.5064,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.5507,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.552,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 5.4418,
            "range": "±1.40%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 5.4838,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.4859,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.024,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.3124,
            "range": "±0.56%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 3.2314,
            "range": "±0.79%",
            "unit": "ms"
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
        "date": 1795042814707,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.8366,
            "range": "±6.71%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 4.3468,
            "range": "±12.70%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 4.5738,
            "range": "±2.59%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.0722,
            "range": "±6.83%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.2888,
            "range": "±12.43%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 3.8179,
            "range": "±8.62%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0001,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0001,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0011,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0005,
            "range": "±1.09%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0115,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0008,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 0.5172,
            "range": "±3.43%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 1.9663,
            "range": "±3.82%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 2.2635,
            "range": "±2.21%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 2.3972,
            "range": "±5.09%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-500",
            "value": 3.1067,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 6.3439,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 2.4565,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 4.948,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1093,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.594,
            "range": "±2.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 2.0487,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 33.0651,
            "range": "±10.06%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 165.3049,
            "range": "±2.24%",
            "unit": "ms"
          },
          {
            "name": "object-translation-25-children",
            "value": 3.5775,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "object-translation-50-children",
            "value": 6.9583,
            "range": "±0.85%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.0709,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.5623,
            "range": "±3.45%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.7656,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0026,
            "range": "±0.09%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0119,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0174,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.0769,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.0773,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.3119,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.007,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0007,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0459,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0037,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.1696,
            "range": "±0.12%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0167,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 6.8039,
            "range": "±5.66%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 41.2111,
            "range": "±4.15%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0003,
            "range": "±1.54%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 52.6121,
            "range": "±2.39%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 53.1646,
            "range": "±2.85%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 36.3511,
            "range": "±2.63%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 17.4515,
            "range": "±2.06%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 42.3784,
            "range": "±3.24%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 50.6679,
            "range": "±4.68%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 111.0198,
            "range": "±2.51%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 129.4148,
            "range": "±3.11%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 11.7294,
            "range": "±8.38%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 58.4176,
            "range": "±2.51%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 13.9348,
            "range": "±1.92%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 24.9537,
            "range": "±2.11%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 2.4222,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 6.3894,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 20.049,
            "range": "±4.64%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 35.9117,
            "range": "±2.57%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0258,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0301,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0294,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.3728,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.4093,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.4121,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 3.9868,
            "range": "±1.36%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 4.1014,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 4.1686,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0185,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.2441,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 2.7264,
            "range": "±0.45%",
            "unit": "ms"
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
        "date": 1795095713361,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.2722,
            "range": "±4.64%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 6.0974,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 7.442,
            "range": "±21.13%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 6.3081,
            "range": "±0.86%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 6.8773,
            "range": "±16.09%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 6.7025,
            "range": "±10.15%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0212,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0012,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1.0055,
            "range": "±5.40%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 3.4228,
            "range": "±3.10%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 4.0127,
            "range": "±2.30%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 3.9561,
            "range": "±5.83%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-500",
            "value": 5.7548,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 11.6765,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 4.494,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 9.0827,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1794,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.9524,
            "range": "±0.73%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.6877,
            "range": "±0.95%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 50.2984,
            "range": "±5.18%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 266.0431,
            "range": "±2.30%",
            "unit": "ms"
          },
          {
            "name": "object-translation-25-children",
            "value": 7.3669,
            "range": "±1.97%",
            "unit": "ms"
          },
          {
            "name": "object-translation-50-children",
            "value": 14.1818,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1349,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.975,
            "range": "±5.03%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.3463,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0051,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0213,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0336,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1391,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.144,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.625,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0123,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0012,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0889,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0063,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.3338,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.027,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 12.7472,
            "range": "±9.97%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 68.8143,
            "range": "±3.93%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0006,
            "range": "±2.30%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 99.8116,
            "range": "±2.39%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 96.1516,
            "range": "±1.05%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 64.6767,
            "range": "±2.10%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 31.129,
            "range": "±3.46%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 73.4609,
            "range": "±1.69%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 89.0961,
            "range": "±2.53%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 171.6833,
            "range": "±2.62%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 191.5393,
            "range": "±2.78%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 15.9458,
            "range": "±1.27%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 82.5977,
            "range": "±2.06%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 19.0186,
            "range": "±1.02%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 40.2881,
            "range": "±3.22%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 4.9055,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 9.7204,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 31.1492,
            "range": "±3.96%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 62.8282,
            "range": "±2.01%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0514,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0603,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0588,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7573,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.8302,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8236,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.1564,
            "range": "±1.72%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.0644,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.0953,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0396,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.531,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 5.4251,
            "range": "±0.92%",
            "unit": "ms"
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
        "date": 1795164054689,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.4109,
            "range": "±8.99%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.1416,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.2017,
            "range": "±0.97%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 5.195,
            "range": "±13.49%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.9765,
            "range": "±8.65%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.9549,
            "range": "±0.88%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.78%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0017,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0179,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.001,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 0.7118,
            "range": "±4.57%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 2.455,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 2.9604,
            "range": "±2.49%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 3.2072,
            "range": "±5.85%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-500",
            "value": 3.5576,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 7.3468,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 2.8065,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 5.6574,
            "range": "±0.24%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1128,
            "range": "±0.90%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.6276,
            "range": "±0.88%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 2.5204,
            "range": "±0.95%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 41.8684,
            "range": "±7.51%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 205.5929,
            "range": "±2.52%",
            "unit": "ms"
          },
          {
            "name": "object-translation-25-children",
            "value": 4.8396,
            "range": "±1.28%",
            "unit": "ms"
          },
          {
            "name": "object-translation-50-children",
            "value": 9.7141,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1045,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.6938,
            "range": "±4.69%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.9149,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0035,
            "range": "±0.10%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0138,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0256,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.0873,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1065,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.365,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0083,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0008,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0566,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0044,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2201,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0181,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 8.7272,
            "range": "±9.55%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 54.1494,
            "range": "±4.34%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0004,
            "range": "±2.75%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 72.2619,
            "range": "±2.08%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 70.9479,
            "range": "±1.57%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 45.1456,
            "range": "±2.93%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 21.6323,
            "range": "±4.51%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 51.2624,
            "range": "±2.07%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 68.1805,
            "range": "±3.14%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 140.4781,
            "range": "±2.96%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 152.8033,
            "range": "±2.80%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 10.6997,
            "range": "±1.36%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 57.1231,
            "range": "±2.22%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 12.5478,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 26.6299,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 3.231,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 6.4104,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 22.2547,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 46.396,
            "range": "±2.42%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 2.3123,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 4.6645,
            "range": "±1.06%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0368,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0418,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0403,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.553,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.6138,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.6095,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 6.4486,
            "range": "±1.89%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 5.9708,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.9398,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 22.4598,
            "range": "±2.28%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 43.8961,
            "range": "±1.48%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0285,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4053,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 3.9068,
            "range": "±0.75%",
            "unit": "ms"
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
        "date": 1795761372657,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 2.9913,
            "range": "±7.17%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 4.717,
            "range": "±13.22%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 4.5401,
            "range": "±1.31%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 4.2519,
            "range": "±7.60%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 4.5671,
            "range": "±12.94%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 4.2028,
            "range": "±8.03%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0001,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0001,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0011,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0005,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0117,
            "range": "±0.15%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0011,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.05%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 0.5474,
            "range": "±4.82%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 1.8861,
            "range": "±2.26%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 2.1666,
            "range": "±1.27%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 2.2969,
            "range": "±6.12%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-500",
            "value": 3.3377,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 7.2739,
            "range": "±1.99%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 2.6627,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 5.4692,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1154,
            "range": "±0.58%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.5692,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 2.2228,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 35.4056,
            "range": "±7.59%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 184.4973,
            "range": "±2.66%",
            "unit": "ms"
          },
          {
            "name": "object-translation-25-children",
            "value": 4.0808,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "object-translation-50-children",
            "value": 8.2319,
            "range": "±0.57%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.075,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.5954,
            "range": "±3.55%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.8555,
            "range": "±1.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0027,
            "range": "±0.14%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0125,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0197,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.0789,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.0815,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.3381,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0072,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0007,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0527,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0039,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.1849,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0176,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 7.6165,
            "range": "±8.52%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 49.4356,
            "range": "±5.77%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0003,
            "range": "±2.96%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 62.5457,
            "range": "±4.00%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 61.6199,
            "range": "±2.19%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 42.6121,
            "range": "±1.41%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 19.5362,
            "range": "±5.05%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 44.9195,
            "range": "±3.08%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 51.5793,
            "range": "±4.81%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 117.1703,
            "range": "±2.44%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 135.6485,
            "range": "±2.77%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 9.5776,
            "range": "±4.00%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 50.5226,
            "range": "±1.97%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 10.3963,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 23.781,
            "range": "±4.31%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 2.3258,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 4.867,
            "range": "±3.14%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 17.4323,
            "range": "±1.36%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 37.4316,
            "range": "±2.12%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 1.8662,
            "range": "±0.73%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 3.7482,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0266,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0314,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.031,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.4056,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.4121,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.4158,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 4.8107,
            "range": "±6.06%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 4.2484,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 4.2536,
            "range": "±0.62%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 16.5551,
            "range": "±2.65%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 32.2292,
            "range": "±1.60%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.019,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.2563,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 2.8499,
            "range": "±0.42%",
            "unit": "ms"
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
        "date": 1797333603339,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.8869,
            "range": "±8.67%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.5566,
            "range": "±1.49%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 6.3877,
            "range": "±15.45%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 5.9754,
            "range": "±3.73%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 5.6223,
            "range": "±8.61%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.238,
            "range": "±1.15%",
            "unit": "ms"
          },
          {
            "name": "decomposed-holder-deletions-2k",
            "value": 24.2983,
            "range": "±3.10%",
            "unit": "ms"
          },
          {
            "name": "decomposed-holder-deletions-4k",
            "value": 49.1125,
            "range": "±1.18%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±3.19%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0017,
            "range": "±0.65%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0184,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0015,
            "range": "±0.39%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 0.7738,
            "range": "±4.38%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 2.7108,
            "range": "±3.86%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 3.1218,
            "range": "±2.80%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 3.2325,
            "range": "±5.70%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-500",
            "value": 5.1762,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 11.118,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 4.049,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 8.4803,
            "range": "±2.89%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1615,
            "range": "±0.90%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.8035,
            "range": "±0.99%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.2544,
            "range": "±1.04%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 44.6784,
            "range": "±5.18%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 231.5279,
            "range": "±2.54%",
            "unit": "ms"
          },
          {
            "name": "object-translation-25-children",
            "value": 5.9892,
            "range": "±1.16%",
            "unit": "ms"
          },
          {
            "name": "object-translation-50-children",
            "value": 11.8181,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1036,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.8079,
            "range": "±4.28%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.0512,
            "range": "±0.45%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0035,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0162,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.023,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1072,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1012,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.4466,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0092,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0009,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0612,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0055,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2456,
            "range": "±0.64%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0225,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 11.1473,
            "range": "±10.29%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 61.5963,
            "range": "±5.09%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.0005,
            "range": "±2.30%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 76.063,
            "range": "±1.54%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 75.4343,
            "range": "±1.53%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 53.1701,
            "range": "±2.33%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 24.2385,
            "range": "±3.72%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 60.655,
            "range": "±2.50%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 67.6646,
            "range": "±3.22%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 144.8885,
            "range": "±3.05%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 166.5201,
            "range": "±2.57%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 12.5517,
            "range": "±1.72%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 68.023,
            "range": "±2.61%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 15.3902,
            "range": "±1.45%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 32.8323,
            "range": "±2.25%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 3.4974,
            "range": "±1.42%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 6.7862,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 24.8977,
            "range": "±2.72%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 50.9326,
            "range": "±2.93%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 2.5541,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 5.2761,
            "range": "±1.19%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.038,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0437,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0428,
            "range": "±0.38%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.5614,
            "range": "±0.55%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.6028,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.6022,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 6.4543,
            "range": "±1.91%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 6.0215,
            "range": "±0.82%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.9895,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 24.6631,
            "range": "±2.36%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 47.4643,
            "range": "±1.40%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0301,
            "range": "±0.61%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4152,
            "range": "±1.35%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 4.4331,
            "range": "±0.76%",
            "unit": "ms"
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
        "date": 1797375082484,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 3.3618,
            "range": "±8.94%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 5.396,
            "range": "±16.02%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 5.1448,
            "range": "±0.80%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 5.1577,
            "range": "±12.13%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 5.0079,
            "range": "±1.17%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 5.3578,
            "range": "±19.52%",
            "unit": "ms"
          },
          {
            "name": "decomposed-holder-deletions-2k",
            "value": 19.3537,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "decomposed-holder-deletions-4k",
            "value": 38.4427,
            "range": "±1.93%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0002,
            "range": "±0.95%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0002,
            "range": "±1.59%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0017,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.0008,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0188,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.001,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.08%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 0.7893,
            "range": "±5.82%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 2.743,
            "range": "±1.77%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 2.9594,
            "range": "±2.57%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 3.1707,
            "range": "±4.88%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-500",
            "value": 3.4595,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 6.9238,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 2.6739,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 5.4125,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.1168,
            "range": "±0.84%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.627,
            "range": "±0.79%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 2.4705,
            "range": "±0.77%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 39.4098,
            "range": "±8.69%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 196.5226,
            "range": "±2.31%",
            "unit": "ms"
          },
          {
            "name": "object-translation-25-children",
            "value": 4.7891,
            "range": "±0.99%",
            "unit": "ms"
          },
          {
            "name": "object-translation-50-children",
            "value": 9.6793,
            "range": "±0.74%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1149,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.6771,
            "range": "±4.54%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 0.8966,
            "range": "±0.52%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0035,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0131,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0248,
            "range": "±0.30%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.0848,
            "range": "±0.34%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1041,
            "range": "±0.17%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.3541,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.0081,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0009,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0554,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.0043,
            "range": "±0.36%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.2149,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0187,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 9.0613,
            "range": "±9.35%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 54.5968,
            "range": "±4.99%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.5449,
            "range": "±0.49%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 69.2783,
            "range": "±1.29%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components-across-entries",
            "value": 70.5711,
            "range": "±2.18%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 71.7902,
            "range": "±2.10%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 44.5131,
            "range": "±3.09%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 21.035,
            "range": "±3.84%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 52.6634,
            "range": "±1.88%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 3.1404,
            "range": "±3.82%",
            "unit": "ms"
          },
          {
            "name": "labels-union-lone-addition",
            "value": 2.8364,
            "range": "±3.22%",
            "unit": "ms"
          },
          {
            "name": "labels-union-two-entries",
            "value": 2.7652,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 133.1076,
            "range": "±2.72%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 147.743,
            "range": "±2.69%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 10.8349,
            "range": "±5.35%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 56.3443,
            "range": "±2.00%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 12.9009,
            "range": "±0.76%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 25.8299,
            "range": "±2.05%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 3.1647,
            "range": "±0.60%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 6.3295,
            "range": "±0.63%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 21.6514,
            "range": "±4.35%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 43.8586,
            "range": "±2.03%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 2.2868,
            "range": "±1.04%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 4.6052,
            "range": "±1.01%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.037,
            "range": "±0.32%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0403,
            "range": "±0.35%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0406,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.5625,
            "range": "±0.89%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.5643,
            "range": "±0.40%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.5691,
            "range": "±0.46%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 6.2514,
            "range": "±1.59%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 5.5832,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 5.5987,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 21.1717,
            "range": "±2.51%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 41.3788,
            "range": "±2.10%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0253,
            "range": "±0.51%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.3707,
            "range": "±0.53%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 3.8161,
            "range": "±0.80%",
            "unit": "ms"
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
        "date": 1797420241766,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cancellation-key-derivation-cold-plain-type",
            "value": 4.1433,
            "range": "±4.70%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-content-container",
            "value": 6.0554,
            "range": "±6.48%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-in-folder-type",
            "value": 6.438,
            "range": "±8.79%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-nested-content-type",
            "value": 6.236,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-composed-type",
            "value": 6.7605,
            "range": "±18.63%",
            "unit": "ms"
          },
          {
            "name": "cancellation-key-derivation-cold-holder-scoped-type",
            "value": 6.322,
            "range": "±12.61%",
            "unit": "ms"
          },
          {
            "name": "decomposed-holder-deletions-2k",
            "value": 28.0171,
            "range": "±0.92%",
            "unit": "ms"
          },
          {
            "name": "decomposed-holder-deletions-4k",
            "value": 60.6851,
            "range": "±1.66%",
            "unit": "ms"
          },
          {
            "name": "shallow-equal",
            "value": 0.0003,
            "range": "±0.94%",
            "unit": "ms"
          },
          {
            "name": "shallow-different-last-field",
            "value": 0.0003,
            "range": "±0.20%",
            "unit": "ms"
          },
          {
            "name": "nested-equal",
            "value": 0.0021,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "nested-different-array-length",
            "value": 0.001,
            "range": "±0.18%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-equal",
            "value": 0.0223,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "array-of-100-elements-last-differs",
            "value": 0.0015,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "same-reference-short-circuit",
            "value": 0,
            "range": "±0.07%",
            "unit": "ms"
          },
          {
            "name": "resolveCommit-fixture-HEAD~20-and-HEAD",
            "value": 1.1755,
            "range": "±4.79%",
            "unit": "ms"
          },
          {
            "name": "streamDiffLines-fixture-HEAD~20..HEAD",
            "value": 3.6187,
            "range": "±4.55%",
            "unit": "ms"
          },
          {
            "name": "getBufferContent-fixture-HEAD~20-and-HEAD",
            "value": 4.2803,
            "range": "±4.76%",
            "unit": "ms"
          },
          {
            "name": "buildTreeIndex-fixture-HEAD-cold",
            "value": 4.0329,
            "range": "±4.84%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-500",
            "value": 5.1844,
            "range": "±0.50%",
            "unit": "ms"
          },
          {
            "name": "grep-file-specs-1000",
            "value": 11.4911,
            "range": "±1.47%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-500",
            "value": 4.173,
            "range": "±0.41%",
            "unit": "ms"
          },
          {
            "name": "grep-dir-specs-1000",
            "value": 8.2834,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-small",
            "value": 0.2163,
            "range": "±0.68%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-medium",
            "value": 0.9797,
            "range": "±0.81%",
            "unit": "ms"
          },
          {
            "name": "pipeline-handler-dispatch-large",
            "value": 3.7133,
            "range": "±1.27%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-10000-paths",
            "value": 51.8184,
            "range": "±7.65%",
            "unit": "ms"
          },
          {
            "name": "visibility-pass-cold-50000-paths",
            "value": 255.7828,
            "range": "±2.07%",
            "unit": "ms"
          },
          {
            "name": "object-translation-25-children",
            "value": 7.8664,
            "range": "±2.70%",
            "unit": "ms"
          },
          {
            "name": "object-translation-50-children",
            "value": 14.4705,
            "range": "±0.85%",
            "unit": "ms"
          },
          {
            "name": "metadata-registry-load",
            "value": 0.1463,
            "range": "±0.29%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-cold-large",
            "value": 0.9582,
            "range": "±4.90%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-cold-large",
            "value": 1.3044,
            "range": "±0.43%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-small",
            "value": 0.0053,
            "range": "±0.11%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-small",
            "value": 0.0215,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-medium",
            "value": 0.0353,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-medium",
            "value": 0.1437,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "metadata-lookup-warm-large",
            "value": 0.1604,
            "range": "±0.16%",
            "unit": "ms"
          },
          {
            "name": "fqn-resolution-warm-large",
            "value": 0.5971,
            "range": "±0.37%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-tree-scope",
            "value": 0.013,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-small-manifest-aggregation",
            "value": 0.0012,
            "range": "±0.27%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-tree-scope",
            "value": 0.0888,
            "range": "±0.19%",
            "unit": "ms"
          },
          {
            "name": "pipeline-medium-manifest-aggregation",
            "value": 0.007,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-tree-scope",
            "value": 0.351,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pipeline-large-manifest-aggregation",
            "value": 0.0301,
            "range": "±0.23%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-100-bundles",
            "value": 12.4207,
            "range": "±10.03%",
            "unit": "ms"
          },
          {
            "name": "pipeline-sgd-no-delta-1000-bundles",
            "value": 68.7397,
            "range": "±4.69%",
            "unit": "ms"
          },
          {
            "name": "no-candidate-10k-lines",
            "value": 0.7518,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components",
            "value": 92.8229,
            "range": "±1.43%",
            "unit": "ms"
          },
          {
            "name": "pure-move-2k-components-across-entries",
            "value": 93.5545,
            "range": "±2.85%",
            "unit": "ms"
          },
          {
            "name": "mixed-moves-and-edits-2k",
            "value": 93.328,
            "range": "±1.26%",
            "unit": "ms"
          },
          {
            "name": "pure-move-1-in-50k-tree",
            "value": 68.3479,
            "range": "±1.84%",
            "unit": "ms"
          },
          {
            "name": "container-moves-200-in-20k-tree",
            "value": 31.1402,
            "range": "±1.85%",
            "unit": "ms"
          },
          {
            "name": "one-folder-component-2k-files-moved",
            "value": 73.847,
            "range": "±1.99%",
            "unit": "ms"
          },
          {
            "name": "labels-union-20-files-5k-labels",
            "value": 4.2841,
            "range": "±3.12%",
            "unit": "ms"
          },
          {
            "name": "labels-union-lone-addition",
            "value": 4.1671,
            "range": "±4.72%",
            "unit": "ms"
          },
          {
            "name": "labels-union-two-entries",
            "value": 4.0586,
            "range": "±4.33%",
            "unit": "ms"
          },
          {
            "name": "get-lines-mixed-amd-25000-lines",
            "value": 178.0372,
            "range": "±2.48%",
            "unit": "ms"
          },
          {
            "name": "get-lines-all-deletions-25000-lines",
            "value": 200.6135,
            "range": "±2.43%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-files",
            "value": 16.1944,
            "range": "±5.51%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-10k-files",
            "value": 81.1743,
            "range": "±1.46%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-2k-components",
            "value": 18.34,
            "range": "±0.67%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-4k-components",
            "value": 39.1195,
            "range": "±3.06%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-2k-siblings",
            "value": 4.7854,
            "range": "±0.47%",
            "unit": "ms"
          },
          {
            "name": "lwc-companions-4k-siblings",
            "value": 9.3651,
            "range": "±0.42%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-2k-documents",
            "value": 29.7715,
            "range": "±0.86%",
            "unit": "ms"
          },
          {
            "name": "infolder-copies-4k-documents",
            "value": 61.6405,
            "range": "±1.64%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-250-nested-components",
            "value": 3.3728,
            "range": "±1.82%",
            "unit": "ms"
          },
          {
            "name": "resource-copies-500-nested-components",
            "value": 6.5778,
            "range": "±0.71%",
            "unit": "ms"
          },
          {
            "name": "parseXml-small",
            "value": 0.0529,
            "range": "±0.31%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-small",
            "value": 0.0604,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-small",
            "value": 0.0596,
            "range": "±0.26%",
            "unit": "ms"
          },
          {
            "name": "parseXml-medium",
            "value": 0.7809,
            "range": "±0.48%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-medium",
            "value": 0.84,
            "range": "±0.21%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-medium",
            "value": 0.8402,
            "range": "±0.22%",
            "unit": "ms"
          },
          {
            "name": "parseXml-large",
            "value": 8.15,
            "range": "±1.58%",
            "unit": "ms"
          },
          {
            "name": "parseToSidePropagating-large",
            "value": 8.3321,
            "range": "±0.25%",
            "unit": "ms"
          },
          {
            "name": "parseFromSideSwallowing-large",
            "value": 8.3536,
            "range": "±0.28%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-7k",
            "value": 32.3519,
            "range": "±1.70%",
            "unit": "ms"
          },
          {
            "name": "metadata-diff-reuse-reversed-14k",
            "value": 64.1708,
            "range": "±1.41%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-smallLabels",
            "value": 0.0358,
            "range": "±0.69%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-mediumProfile",
            "value": 0.4636,
            "range": "±0.66%",
            "unit": "ms"
          },
          {
            "name": "writeXmlDocument-largeProfile",
            "value": 4.8711,
            "range": "±0.75%",
            "unit": "ms"
          }
        ]
      }
    ]
  }
}