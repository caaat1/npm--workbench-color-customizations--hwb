---
name: workbench-color-customizations-hwb
description: Change, retint or set up a VS Code project's colour identity (workbench.colorCustomizations) when the palette is a typed TypeScript module built with Konstantin's package @fibber/workbench-color-customizations-hwb (new WorkbenchColorCustomizations({ … new Hwb(…) }), written to settings.json by `npx workbench-color-customizations-hwb write`). Use whenever such a project's window, title bar, status bar or tab colours should change (warmer, darker, muted, another hue, match another project), when `workbench-color-customizations-hwb check` reports drift or the palette refuses a colour, or when a project should move from vsc-palette's JSON token file or hand-written hex to workbench-color-customizations-hwb, even if the request only says "make it greener" or names the project.
---

# workbench-color-customizations-hwb

The palette of a VS Code workspace lives in a TypeScript module, by default
`.vscode/settings/workbench.colorCustomizations.ts`, exporting
`colorCustomizations`. `npx workbench-color-customizations-hwb write` projects it into the
`workbench.colorCustomizations` block of `.vscode/settings.json`, so that
block is generated: change the palette, never the hex.

The package is **`@fibber/workbench-color-customizations-hwb`**: local folder
`creative/coding/workbench-color-customizations-hwb/`, repo
`caaat1/npm--workbench-color-customizations--hwb` (public).
This skill lives in that repo's `skill/` folder, so the skill and the API
change in the same commit. Until 0.4.0 the package, its command and this
skill were called `hwb-workbench`: a project that still says so moves to the
new name with its next upgrade. When they disagree, the package's source and
`README.md` win; fix the skill.

**Projects still on vsc-palette.** This skill supersedes vsc-palette, whose
repo is archived. A project whose palette is its JSON token file
(`.vscode/settings/workbench.colorCustomizations.hwb.jsonc`, the older
looms) moves to the package first: when its colours should change, offer
the move, and make it once the user agrees.

## The API in brief

```ts
import {
  Hwb,
  WorkbenchColorCustomizations,
} from '@fibber/workbench-color-customizations-hwb'

const base = new Hwb(85, 19.61, 56.86) // hue, whiteness, blackness: CSS order

export const colorCustomizations = new WorkbenchColorCustomizations({
  chat: { findMatchBackground: base.withAlpha(0.5) },
  tab: { activeBackground: base },
  titleBar: { activeBackground: base, inactiveBackground: base.blacken(17) },
})
```

- `new Hwb(hue, whiteness, blackness)`: hue from 0 to below 360,
  whiteness and blackness 0 to 100 with a sum of at most 100, at hex
  precision (hue 0.1, the others 0.01). A value outside, or finer, is
  refused: each colour has one spelling.
- `withAlpha(a)`, `rotate(degrees)`, `whiten(points)`, `blacken(points)`
  return new colours; a negative step takes away. A step past the ranges
  settles as CSS renders it (clamped, a sum past 100 written as its grey),
  so a derivation never throws for range, only for a step that is no
  finite number.
- Keys are VS Code's colour IDs: the group, then the rest of the ID as
  one key (`checkbox: { 'disabled.background': … }`), the few dotless IDs
  at the top. The editor shows each ID's VS Code description and strikes
  the deprecated ones.
- The constructor refuses an unknown ID, a value that is no `Hwb` and an
  opaque colour where VS Code needs transparency, all problems in one
  `AggregateError`. Its messages say what to do.
- Commands, run in the workspace root (`--palette=<file>` for another
  module): `init` writes a first palette from settings.json's colours,
  never overwriting one; `write` rewrites only the colour block, keeping
  every comment and other setting; `check` exits 1 and lists the IDs
  added, changed and removed when settings.json and the palette differ.

## Shape: bases and derivations

Keep a few named base colours at the top of the palette and derive the
rest from them (`base.whiten(10)`, `base.blacken(17)`, `accent =
base.rotate(180)`). A retint then changes one line and every derived
colour follows, which is the point of a palette held as code. Give a base
a name by its role (`chrome`, `accent`, `text`), not by its value.

To reshape a flat palette (each colour a literal, as `init` writes it):
group colours whose hue is within a degree or two, pick the most used of
each group as its base, and write the others as the base plus their
difference (`base.whiten(Δw).blacken(Δb)`, `rotate(Δh)` where the hue
differs). Write both differences even when one looks small: a darker
colour usually has less whiteness as well as more blackness, and a
`blacken` alone that pushes whiteness plus blackness past 100 settles
into a grey without any error. Apply the step that takes away first
(`chrome.blacken(-49.63).whiten(70.74)`, not the reverse): each step
settles on its own, so adding first can pass 100 on the way. Keep differences to two decimals and
hues to one, and the result is the same `Hwb`, so `check` stays clean:
run it to prove that nothing moved. Ask before merging colours that differ visibly; two values
a byte apart may be one intent or two.

## Set a project up

1. Install the package from its latest tag
   (`npm install --save-dev github:caaat1/npm--workbench-color-customizations--hwb#vX.Y.Z`);
   npm 12 fetches git dependencies only with `allow-git=root` in the
   project's `.npmrc`.
2. Write the palette:
   - From vsc-palette's token file when there is one: its `hwb(…)` values
     are exact, while hex read back from settings.json drifts by a tenth
     of a degree in hue (85 comes back as 85.7). Copy the values into
     `new Hwb(…)` calls, keeping the token file's grouping.
   - Otherwise `npx workbench-color-customizations-hwb init`.
     Then reshape into bases if the user wants that (they usually do).
3. Add the palette file to the project's `tsconfig` `include`, so the
   typed lint sees it, and give the export its type
   (`export const colorCustomizations: WorkbenchColorCustomizations = …`,
   which `isolatedDeclarations` asks for). A palette is data written as
   code, so three taut rules don't fit it (magic numbers, top-level side
   effects, a devDependency imported); the package carries their
   records: in the project's `eslint.config.ts`,
   `decision: [...buildPaletteDecision()]` from
   `@fibber/workbench-color-customizations-hwb/taut` (`{ files }` for a palette elsewhere).
   Then run the project's lint and `taut-check`.
4. `npx workbench-color-customizations-hwb check`: it should report no change. A change here
   means a value was copied wrong; fix the palette, not settings.json.
5. Ask before retiring what the palette replaces: the token file, its
   `// Projected from …` comment in settings.json, vsc-palette notes in the
   project's CLAUDE.md.

## Change colours

1. Translate the request into operations on the bases and say it back
   plainly before writing, for example "warmer and a little darker →
   chrome.rotate(-10).blacken(4)". Warmer moves the hue toward red and
   orange (lower on the wheel for greens and yellows, higher for
   purples); cooler moves it toward blue; muted adds both whiteness and
   blackness; brighter takes blackness away. Ask when a word could mean
   two things, or which neighbouring projects' hues the new one should
   stand apart from.
2. Edit the bases (or the one colour named), not the derived lines.
3. `npx workbench-color-customizations-hwb write`, then `check`, and report the IDs it changed.
4. Alpha only changes when the user asks.

## When check or the palette complains

- **Drift** (`check` exits 1): either settings.json was edited by hand,
  or the palette changed without a `write`. Ask which is meant. To keep a
  hand-picked colour, read it into the palette with `Hwb.fromHex('#…')`
  (and fold it into a base if it belongs to one); otherwise `write`.
- **"needs transparency: give it an alpha below 1"**: VS Code draws that
  colour over something else (selections, highlights, diff backgrounds).
  Add `.withAlpha(…)`; the registry's `defaultAlpha`, when it has one,
  is VS Code's own choice (`registry/data.json` in the package repo).
- **"is no VS Code colour"**: a typo, or an ID newer than the package's
  registry. Look for a near name in the editor's completion; if VS Code
  has it and the package does not, the registry needs a refresh.
- **New VS Code colours**: the registry is refreshed in the package repo
  (`npm run refresh`, which mines the installed VS Code), released, and
  the project upgrades. Don't add IDs to a project by hand.

## House rules that apply here

The palette module is linted at full strictness like any house code: when
a rule fires, explain it and change the code first; any relaxation is the
user's decision, one at a time. Commit and push at the end of a finished
change, staging the exact files.
