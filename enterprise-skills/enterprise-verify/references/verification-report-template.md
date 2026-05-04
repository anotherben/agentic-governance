# Verification Report Template

```markdown
# Enterprise Verification Report

**Task**: ...
**Date**: YYYY-MM-DD
**Evidence Window**: fresh commands run in this session
**Proof Scope Verdict**: function-level | slice-level | domain-level | full-system

## Automated Checks

- tests:
- build:
- lint:
- import resolution:
- debug artifact scan:

## Postcondition Trace

| Contract Item | Evidence |
|---------------|----------|
| PC-1 | `test name` |

## Code Execution Trace

| Changed Runtime File | Executing Evidence | Result |
|----------------------|--------------------|--------|
| `path/to/file.js` | test/live/E2E command | PASS/FAIL |

## E2E Trace And Edge Cases

| Workflow | Source Of Truth | Final Consumer | Edge Cases Tested | Evidence |
|----------|-----------------|----------------|-------------------|----------|
| ... | DB/API/input/file | UI/export/log | null/empty/tenant/permission/retry | command |

## Live DB Proof

| Schema/Query Claim | Mock-Free Evidence | Result |
|--------------------|--------------------|--------|
| ... | `.live.test.js` / psql / integration command | PASS/FAIL |

## Repo Gate Matrix

| Gate | Local Command | Result |
|------|---------------|--------|
| PR body / delivery gate | `...` | PASS/FAIL |
| no-new-mock guard | `...` | PASS/FAIL |
| DB ownership gate | `...` | PASS/FAIL |
| live-proof registry | `...` | PASS/FAIL/N/A with reason |
| required CI mirror | `...` | PASS/FAIL |

## Review Freshness

- Final diff SHA:
- Review artifact covers this diff: YES/NO
- Forge artifact covers this diff: YES/NO
- CI/gate-driven pivots after review/forge:
- Re-review/re-forge evidence if pivot occurred:

## Headless Browser Proof

| UI/PDF/File Workflow | Headless Command | Result |
|----------------------|------------------|--------|
| ... | `npx playwright test ...` | PASS/FAIL/SKIPPED with reason |

## Diff Classification

- required:
- enabling:
- drift:

## Conclusion

- what is proven
- what is not proven
- final verdict
```
