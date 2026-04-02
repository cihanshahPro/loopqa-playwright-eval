# loopqa-playwright-eval

Public archive of the **CB-EVAL Playwright suite** in two stages of evolution.

## Structure

- `v1/` — original data-driven Playwright + TypeScript board verification suite
- `v2/` — universalized black-box version with parameterized JSON-driven inputs

## Why both versions exist

This repo preserves the evolution of the evaluation harness:

- **V1** shows the first working suite focused on the original board verification flow
- **V2** expands the idea into a more reusable system that can be driven by different inputs and test scenarios

That makes the progression easy to inspect without hiding the original implementation.

## Highlights

### V1
- Playwright + TypeScript
- data-driven board verification
- original CB-EVAL suite shape

### V2
- keeps the Playwright + TypeScript foundation
- adds a more universal black-box harness
- supports JSON-driven scenarios and broader reuse

## Getting started

### V1
```bash
cd v1
npm install
npm test
```

### V2
```bash
cd v2
npm install
npm test
```

## Notes
- `node_modules/`, test run artifacts, and other local machine output are intentionally excluded
- source projects came from Captain's local workspace under Franky's CB-EVAL folders
