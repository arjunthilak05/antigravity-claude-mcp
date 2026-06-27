# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/), and this
project adheres to [Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-06-27

### Added
- Initial release.
- MCP stdio server exposing the `ask_antigravity` tool, backed by the Antigravity CLI (`agy -p`).
- `paths` support: pass files/folders that Antigravity reads in full via `--add-dir`.
- Configurable model (`AGY_MODEL`, default `Gemini 3.1 Pro (High)`) and timeout (`AGY_TIMEOUT`).
- Auto-detection of the real `agy` CLI that skips the Antigravity IDE (`Antigravity.app`) symlink.
- CLI subcommands: `install`, `uninstall`, `doctor`.
- `examples/CLAUDE_ANTIGRAVITY_LOOP.md` — a drop-in two-model collaborative loop.
- CI smoke test (handshake + tool advertisement, no model call required).
