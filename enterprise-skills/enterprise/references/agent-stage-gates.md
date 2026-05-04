# Agent Stage Gates

Gate enforcement is agent-bound, not repo-bound.

Before a gated stage starts, run the stable wrapper:

```bash
enterprise-required-gates --repo-root "$PWD" --agent-id <agent-id> --stage <stage>
```

Use stable wrappers from any worktree, including clean promotion worktrees that
do not yet contain repo-local gate files:

```bash
enterprise-required-gates --repo-root <repo-root> --stage <stage> --agent-id <agent-id>
enterprise-agent-session record-stage --repo-root <repo-root> --agent-id <agent-id> --stage <stage> --artifact key=path
enterprise-containment --repo-root <repo-root> --agent-id <agent-id> --path <file>
```

The wrappers prefer `tools/enterprise-skills/enterprise/scripts/` when present
and fall back to the reviewed global copy under
`~/.codex/skills/enterprise/scripts/`.

After a stage writes its artifact, record the handoff:

```bash
enterprise-agent-session record-stage --repo-root "$PWD" --agent-id <agent-id> --stage <stage> --artifact key=path
```

Minimum upstream requirements by stage:

- `contract`: recorded `plan`
- `build`: recorded `plan`, recorded `contract`, and contract file is `LOCKED`
- `review`: recorded `build`, recorded `plan`, recorded `contract`
- `forge`: recorded `review`, recorded `plan`, recorded `contract`, recorded `review` artifact
- `verify`: recorded `build`, recorded `plan`, recorded `contract`, and review evidence unless the path is `QUICK`
- `harness`: recorded `verify` and recorded `verification` artifact
- `compound`: recorded `verify` and recorded `verification` artifact

Recommended artifact keys:

- `design`
- `plan`
- `contract`
- `postconditions`
- `review`
- `forge_report`
- `verification`
- `solution`
