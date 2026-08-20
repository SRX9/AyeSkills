# Aye Skills

[![skills.sh](https://skills.sh/b/SRX9/Aye-Skills)](https://skills.sh/SRX9/Aye-Skills)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

Agent skills for developers, product people, and founders.

These are procedures I actually use — not vibe-coding playbooks. Each skill is a `SKILL.md` in the [Agent Skills](https://agentskills.io/specification) format, so any compatible agent can load it.

Agents default to helping the person in the chat. That is a problem when you need an honest buyer, a skeptical reviewer, or a process that will not rescue a weak idea. These skills encode the other posture.

## Install

```bash
npx skills@latest add SRX9/Aye-Skills
```

Pick the skills you want and which agents to install them on. The CLI writes ordinary files you own.

One skill only:

```bash
npx skills@latest add SRX9/Aye-Skills --skill independent-buyer-panel
```

Works with Cursor, Claude Code, Codex, and other agents that speak the open skill format.

## Skills

- **[independent-buyer-panel](./skills/independent-buyer-panel/SKILL.md)** — Judge a product without founder bias. Sixteen to eighteen real buyers, independent verdicts, no rescue mission.

## Use

After install, ask your agent:

```
Judge this product with the independent buyer panel: <url or paste>
```

Or invoke it by name: `/independent-buyer-panel`.

## Add yours

See [CONTRIBUTING.md](./CONTRIBUTING.md). More skills will land here the same way.

## License

[MIT](./LICENSE)
