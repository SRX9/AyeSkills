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
npx skills@latest add SRX9/Aye-Skills --skill app-store-screenshots
```

Works with Cursor, Claude Code, Codex, and other agents that speak the open skill format.

## Skills

- **[independent-buyer-panel](./skills/independent-buyer-panel/SKILL.md)** - Judge a product without founder bias. Sixteen to eighteen real buyers, independent verdicts, no rescue mission.
- **[product-pivot-brainstorm](./skills/product-pivot-brainstorm/SKILL.md)** - Product pivot brainstorm: facts first, what buyers already pay for, then 24-30 independent one-variable lanes. One direction to try, with a testable hypothesis. No buyer panel, no rent plan.
- **[app-store-screenshots](./skills/app-store-screenshots/SKILL.md)** - App Store and Google Play screenshots from your real app: value prop first, one message per screen, real trust signals only. Storyboard and per-screen prompts, images made with your AI's image generation, the real UI swapped back in, and upload-ready PNGs at exact store sizes. HTML fallback when no image model is available.

## Use

After install, ask your agent:

```
Brainstorm product pivots from: <url or paste>
```

```
Make App Store screenshots for this app. Captures are in ./raw, logo in ./brand.
```

Or invoke by name: `/product-pivot-brainstorm`, `/independent-buyer-panel`, or `/app-store-screenshots`.

## Add yours

See [CONTRIBUTING.md](./CONTRIBUTING.md). More skills will land here the same way.

## License

[MIT](./LICENSE)
