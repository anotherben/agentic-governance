# Final Gate Checks

Run and record:

1. required artifacts exist
2. no forbidden Claude files were modified
3. expected skill folders exist
4. frontmatter exists in every `SKILL.md`
5. staged references exist where linked
6. install target is not touched without approval
7. verification report exists for the current agent session
8. changed runtime files have code execution proof, E2E trace proof, or documented non-runtime reason
9. schema, query, and data-sensitive changes have live/integration DB proof, not mock-only, migration-only, or diff-only evidence
10. UI, PDF, file upload, preview, download, and rendered workflow changes have headless browser evidence
11. edge cases named in plan or contract are verified or explicitly blocked
12. remaining risks are named explicitly
13. repo gate matrix passed locally: PR body/delivery gate, no-new-mock guard, DB ownership gate, live-proof registry, and required CI mirrors
14. review and forge artifacts cover the current final diff after any CI-driven pivot

Use `FAIL` for missing artifacts or unauthorized install writes.
Use `FAIL` for missing code execution proof, required live DB proof, required E2E trace proof, or required headless browser proof.
Use `FAIL` when required repo gates are only assumed from CI or when review/forge evidence predates the current code.
