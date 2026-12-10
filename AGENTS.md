# AGENTS.md

Operating notes for AI coding agents (Claude Code, Codex, Cursor, Copilot and others) working in this repository. Everything here is derived from the files in the tree, so trust it over guesses and update it when the facts change.

## What this repository is

A SperaxOS shopping agent for Bitrefill (gift cards, eSIMs, phone top-ups paid with crypto or balance), plus the same playbook packaged as a Claude Code plugin skill. The agent is a JSON definition, not executable code: the API calls come from the `sperax-bitrefill` plugin in [nirholas/bitrefill-plugin](https://github.com/nirholas/bitrefill-plugin).

- License: all rights reserved (see `LICENSE`). Do not change it.

## Layout

- `src/bitrefill-shopping-assistant.json`: the agent definition. The file name must equal its `identifier`, and `pluginCount` must equal the length of `plugins`.
- `locales/bitrefill-shopping-assistant.<locale>.json`: translations of title, description and system role.
- `plugins/bitrefill-shopping-assistant/`: Claude Code plugin (`.claude-plugin/plugin.json`, `skills/bitrefill-shopping/SKILL.md`).
- `.claude-plugin/marketplace.json`: marketplace entry pointing at that plugin.
- `scripts/build.ts`: validates `src/*.json` and writes `dist/agents.json` (gitignored).
- `tests/agents.test.ts`: bun tests for definitions, locales and the build script.

## Commands

| Task | Command |
|---|---|
| install | `bun install` (or `npm install`) |
| test | `bun test` |
| build | `bun run build` |
| format JSON | `bun run format` |

Run `bun test` before you finish a change.

## Rules

- Keep the system role in `src/` and the skill in `plugins/` consistent. If you change payment methods, workflow steps or the spending rule in one, update the other.
- Every file in `locales/` must belong to an agent in `src/` and translate title, description and system role (the tests enforce this).
- Never put real API keys, secrets or invoice data in any file.
- Keep `README.md` accurate: payment methods, tiers and counts must match the agent definition.
- Do not add or edit anything under `.github/workflows/`.
- No TODO comments, stubs, sample data or commented-out code.
- Commit messages follow `type(scope): summary` and describe the change.

## Where to raise things

- Bugs and feature requests: https://github.com/nirholas/bitrefill-agent/issues
- Security issues: see `SECURITY.md`; report privately, never in a public issue.
