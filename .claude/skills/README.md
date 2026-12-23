# Claude skills for this project

Claude Code loads these automatically when working in this repository.

| Skill | What it does | Source | Commit | License |
| --- | --- | --- | --- | --- |
| `unslop` | Turns AI-looking UI into a designed interface | [heydamir/unslop](https://github.com/heydamir/unslop) | 620163e | CC BY 4.0, credit Damir Sokolovsky (@heydamir) |
| `ui-ux-pro-max` | Searchable UI/UX guidance: styles, palettes, font pairings, UX rules | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 8dcc92c | MIT |
| `swiftui-pro` | Reviews SwiftUI code for modern APIs and performance | [twostraws/swiftui-agent-skill](https://github.com/twostraws/swiftui-agent-skill) | f2920b6 | MIT |
| `apple-design` | Reviews and improves designs against Apple's Human Interface Guidelines | [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) | ab027f0 | MIT |
| `impeccable` | Reviews and refines screens: `distill`, `quieter`, `clarify`, `critique`, `audit` and more | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 3c761b6 | Apache 2.0 |
| `dashboard-design` | Totals, charts, ranked lists and their states | [abdiraimov-otabek/dashboard-design-skill](https://github.com/abdiraimov-otabek/dashboard-design-skill) | 16253ae | MIT |
| `web-design-guidelines` | Checks code against Vercel's Web Interface Guidelines | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 18e8440 | MIT (stated in its README) |
| `frontend-design` | Visual direction, typography and interface writing | [anthropics/skills](https://github.com/anthropics/skills) | 719bc4d | See its LICENSE.txt |
| `taste-copywriting` | Plain, short interface copy | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | bada7b7 | MIT |
| Emil Kowalski's skills, listed below | Motion, gestures, phone polish, worst-case data | [emilkowalski/skills](https://github.com/emilkowalski/skills) | 82d613b | MIT |

Emil Kowalski's: `animate`, `animation-performance`, `animation-vocabulary`, `apple-motion`, `ask-emil`, `break-ui`, `choreograph`, `emil-design-eng`, `find-animation-opportunities`, `fix-layout-shift`, `gestures`, `improve-animations`, `interrupt-ui`, `learn-taste`, `mobile-native`, `prototype`, `remove-animations`, `review-animations`, `ui-research`.

## Changes from the originals

- `impeccable`: text only. The engine it downloads, the edit hook, live mode and the parts that depend on them are left out, and `SKILL.md` says so.
- `dashboard-design`: the closing block that advertises the author's products is removed.
- `taste-copywriting`: the only part taken from that repository. Its main skill is 122 MB, runs a script whenever Claude stops, and is mostly for marketing sites.
- `apple-motion` is Emil Kowalski's `apple-design`, renamed because this folder already has an `apple-design`.
- His Swift, Expo, Sonner and library-picking skills are left out, since Woker is plain HTML, CSS and JavaScript.

## Which one wins

The app's own look and the owner's wishes come first: clean screens, few words. Where skills disagree, choose the simpler option.

Each folder keeps its original LICENSE where the source has one. To update a skill, copy the same folder again from its repository.
