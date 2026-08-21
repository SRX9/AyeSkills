# Aye Skills

[![skills.sh](https://skills.sh/b/SRX9/Aye-Skills)](https://skills.sh/SRX9/Aye-Skills)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

Agent skills for developers, product people, and founders.

These are procedures I actually use - not vibe-coding playbooks. Each skill is a `SKILL.md` in the [Agent Skills](https://agentskills.io/specification) format, so any compatible agent can load it.

Agents default to helping the person in the chat. That is a problem when you need an honest buyer, a skeptical reviewer, or a process that will not rescue a weak idea. These skills encode the other posture.

## Install

```bash
npx skills@latest add SRX9/Aye-Skills
```

Pick the skills you want and which agents to install them on. The CLI writes ordinary files you own.

One skill only:

```bash
npx skills@latest add SRX9/Aye-Skills --skill independent-buyer-panel
npx skills@latest add SRX9/Aye-Skills --skill product-pivot-brainstorm
```

Works with Cursor, Claude Code, Codex, and other agents that speak the open skill format.

## Skills

- **[independent-buyer-panel](./skills/independent-buyer-panel/SKILL.md)** - Judge a product without founder bias. Sixteen to eighteen real buyers, independent verdicts, no rescue mission.
- **[product-pivot-brainstorm](./skills/product-pivot-brainstorm/SKILL.md)** - Product pivot brainstorm: facts first, what buyers already pay for, then 24-30 independent one-variable lanes. One direction to try, with a testable hypothesis. No buyer panel, no rent plan.

## Use

After install, ask your agent:

```
Brainstorm product pivots from: <url or paste>
```

Or invoke by name: `/product-pivot-brainstorm` or `/independent-buyer-panel`.

## Add yours

See [CONTRIBUTING.md](./CONTRIBUTING.md). More skills will land here the same way.

## License

[MIT](./LICENSE)
