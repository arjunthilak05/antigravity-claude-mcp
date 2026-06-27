# Launch playbook

Honest framing: "viral" = **low friction × real value × reaching the right people at the right moment.** You can't force it, but you can remove every reason for someone *not* to share it. This package is already low-friction (one command, zero deps); the work now is distribution. Checklist below.

## Before you post anything

- [ ] `npm publish` so `npx -y antigravity-claude-mcp` works for everyone (`npm login` first).
- [ ] Tag a release: `git tag v0.1.0 && git push --tags`, then cut a GitHub Release from the CHANGELOG.
- [ ] Add repo **topics**: `mcp`, `claude-code`, `antigravity`, `gemini`, `ai`, `code-review`, `llm`.
- [ ] Set a **social preview image** (Settings → Social preview) — this is what renders on X/LinkedIn.
- [ ] Record a **15–30s demo GIF/video**: ask Claude something, watch it call `ask_antigravity`, show the second model catching a bug. Put the GIF at the top of the README. One concrete win beats a feature list.
- [ ] Verify the README quickstart on a clean machine (or ask a friend to).

## The one thing that actually spreads

A single, specific, *surprising* demo. Not "an MCP bridge for Antigravity" — instead:

> "Claude wrote the code. Then Gemini caught a race condition Claude missed. Here's the 20-second clip."

Lead with the moment two models disagreed and the second one was right.

## Where to post (in order)

1. **X/Twitter** — the demo clip + the one-line install. Tag relevant dev-tool / Claude / MCP accounts. Reply to people complaining about single-model blind spots.
2. **Reddit** — r/ClaudeAI, r/LocalLLaMA, r/ChatGPTCoding. Lead with the demo, not the repo. Be present in comments.
3. **Hacker News** — "Show HN: Give Claude Code a second-opinion model via MCP". Post mid-week morning ET; answer every comment for the first 2 hours.
4. **MCP server lists** — open PRs adding it to the awesome-mcp-servers / community registries. This is durable, compounding discovery.
5. **LinkedIn** — the same clip, slightly more "why this matters" framing.

## Compounding, not one-shot

- Keep issues answered within a day for the first few weeks.
- Each genuinely-useful release = another reason to post an update.
- Write one short blog post / dev.to article: "Why I stopped letting Claude review its own code."

## Don't

- Don't spam identical copy across subreddits (bans + backlash).
- Don't overclaim ("10x your coding"). The honest pitch — *a second model catches what the first misses* — is stronger and survives scrutiny.
