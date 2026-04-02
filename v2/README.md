# LoopQA Eval V2 — Universal Black Box System

This version keeps the original V1 suite intact and adds a fully parameterized V2 harness.

## Input shape

Edit `testInput.json` with any project name and any number of test cases:

```json
{
  "projectName": "API Service",
  "testCases": [
    {
      "card": "Database optimization",
      "column": "Backlog",
      "tags": ["Performance", "Critical"]
    }
  ]
}
```

## Run

```bash
cd /Users/minicihan/.openclaw/workspace-franky/loopqa-eval-v2
npm install
npm test
```

## What is universal here
- any project name
- any card title
- any column name
- any tag list
- any number of test cases
- tests are generated dynamically from JSON input
