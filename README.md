# qubix-design

A design skill for building web UI in the Qubix studio design system: near-black surfaces, light-built depth, editorial Inter and Geist Mono typography, tactile light and dark buttons, glass navbar, vivid capability tints, graphite and pearl foil membership cards, custom dropdown and date picker patterns, and restrained motion.

Derived from the production studio site at https://qubix.zagan.space (December 2026).

## Install

Claude Code:

```bash
git clone https://github.com/vihanga-nimsara/qubix-design.git ~/.claude/skills/qubix-design
```

OpenCode and other skill loaders that read `~/.config/opencode/skills`:

```bash
git clone https://github.com/vihanga-nimsara/qubix-design.git ~/.config/opencode/skills/qubix-design
```

Project-local install:

```bash
git clone https://github.com/vihanga-nimsara/qubix-design.git .agents/skills/qubix-design
```

Then ask for a page "in the Qubix style" or invoke the skill directly.

## Preview

Open `assets/demo.html` in a browser. It shows every core component and homepage section on one self-contained page with the standalone CSS and motion script.

## Contents

- `SKILL.md`: workflow, principles, special components, adaptation rules and quality checklist
- `assets/qubix.css`: standalone tokens, components, sections helpers, form fields, overlay surfaces and membership card
- `assets/motion.js`: optional zero-dependency behaviours
- `assets/demo.html`: complete preview markup
- `assets/MembershipCard.tsx`: React source for the Prestige UI membership card (MIT)
- `assets/`: Qubix and PairSpace marks plus founder photos for the demo
- `references/tokens.md`: colours, type, spacing, radii, surface recipes, tints, Tailwind v4 and BoardUI mapping
- `references/components.md`: component anatomy and rules
- `references/sections.md`: homepage sequence and page patterns
- `references/motion.md`: easings, durations, keyframes and event mapping
- `references/content.md`: voice, copy rules and accessibility checklist

## Attribution

- Membership card: Prestige UI, MIT License, https://github.com/vora-aryan/Prestige-UI
- BoardUI dropdown and date picker patterns: https://www.boardui.com, installed in the Qubix site
- Silk and ElectricBorder: React Bits, used in the Qubix site; documented here with their exact settings and CSS stand-ins
- Qubix marks, copy and design tokens: Qubix Studio

Skill content is MIT licensed. See `LICENSE`.
