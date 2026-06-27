# Contributing

Thanks for considering a contribution! This project is intentionally tiny and dependency-free — let's keep it that way.

## Dev setup

```bash
git clone https://github.com/arjunthilakeros/antigravity-claude-mcp
cd antigravity-claude-mcp
npm test            # smoke test (no agy / network needed)
node bin/cli.mjs doctor   # checks your local agy + auth (calls the model)
```

## Ground rules

- **Zero runtime dependencies.** Standard library only. PRs adding deps need a strong reason.
- **Keep the protocol layer correct.** It speaks newline-delimited JSON-RPC 2.0 (MCP). If you touch it, run `npm test`.
- **Small, focused PRs.** One change per PR. Update the README/CHANGELOG when behavior changes.
- **Be kind.** Assume good intent.

## Ideas welcome

- Support for additional `agy` flags (conversation resume, sandbox mode).
- A `brainstorm`-style tool that asks several models and diffs their answers.
- Windows path detection.

Open an issue first for anything non-trivial so we can agree on the approach.
