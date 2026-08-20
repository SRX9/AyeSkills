# Contributing

This repo follows the [Agent Skills](https://agentskills.io/specification) format so Cursor, Claude Code, Codex, and other agents can install the skills with:

```bash
npx skills@latest add SRX9/Aye-Skills
```

## Add a skill

1. Create a directory whose name is the skill id:

   ```
   skills/your-skill-name/SKILL.md
   ```

2. The directory name **must** match the `name` field in frontmatter.
3. Put only what the agent needs to do the job. Keep `SKILL.md` under 500 lines. Move long reference material to files next to it (`references/`, `scripts/`, `assets/`) and link them one level deep from `SKILL.md`.

## `SKILL.md` frontmatter

Required:

```yaml
---
name: your-skill-name
description: What the skill does, and when to use it. Include trigger terms.
license: MIT
---
```

Rules:

- `name`: lowercase letters, numbers, hyphens. No leading, trailing, or consecutive hyphens. Max 64 characters.
- `description`: 1–1024 characters. Third person. State **what** and **when**. This is how agents decide to load the skill.
- Optional: `metadata.author`, `metadata.version`, `compatibility`, `disable-model-invocation`.

Set `disable-model-invocation: true` only when the skill must be named explicitly (heavy orchestrators). Omit it when the agent should reach for the skill from the task.

## Body

Write instructions the agent would not already know: the procedure, the scoring rules, the output shape, the failure modes.

Do not pad with encouragement, background essays, or a roadmap. If the user supplied exact copy for a skill, keep it verbatim.

## Checklist

- [ ] Folder name equals `name`
- [ ] Description includes what and when
- [ ] Linked from the Reference section in `README.md`
- [ ] MIT (same as this repo)
