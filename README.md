# workbench-color-customizations-hwb

A typed source of truth for a VS Code workspace's
`workbench.colorCustomizations`: the palette is a TypeScript module, its
colours `Hwb` values checked when they are made, its keys checked against
VS Code's colour registry, and `settings.json` is written from it.

Until 0.4.0 the package and its command were called `hwb-workbench`.

```ts
import {
  Hwb,
  WorkbenchColorCustomizations,
} from '@fibber/workbench-color-customizations-hwb'

export const colorCustomizations = new WorkbenchColorCustomizations({
  chat: {
    findMatchBackground: new Hwb(85, 7.45, 84.31).withAlpha(0.5),
  },
  sideBar: {
    background: new Hwb(85, 9.45, 79.87),
  },
})

colorCustomizations.toSettings()
// { 'chat.findMatchBackground': '#1f281380', 'sideBar.background': '#283318ff' }
```

- `new Hwb(hue, whiteness, blackness)` takes CSS's order and ranges (hue
  0 to below 360, whiteness and blackness 0 to 100, together at most
  100), at the precision a hex colour holds; `withAlpha` gives a copy
  with an alpha from 0 to 1.
- `rotate(degrees)`, `whiten(points)` and `blacken(points)` derive a new
  colour (a negative step takes away), keeping the alpha: a step past the
  ranges settles as CSS renders it, each channel clamped to 0 to 100 and
  a whiteness and blackness past 100 written as their grey. So
  `base.whiten(15).rotate(180)` reads as the plan it is.
- The palette's keys are VS Code's colour IDs: the group, then the rest
  of the ID as one key (`checkbox: { 'disabled.background': … }`), the
  few IDs without a dot at the top. The editor shows VS Code's
  description of each, and marks the deprecated ones.
- The constructor refuses a key VS Code does not know, a value that is
  no `Hwb`, and an opaque colour where VS Code needs transparency,
  listing every problem in one `AggregateError`.
- `toSettings()` (and `toJSON()`) gives the frozen `settings.json` form:
  full IDs, sorted, `#rrggbbaa`.

The colour IDs come from an installed VS Code: `npm run refresh` mines
its bundle (`--dry-run` to only report, `--vscode=<folder>` for another
install), rewrites `registry/data.json` and regenerates the types.

## Writing settings.json

Put the palette at `.vscode/settings/workbench.colorCustomizations.ts`,
exporting it as `colorCustomizations`, then run in the workspace root:

```sh
npx workbench-color-customizations-hwb init    # write the palette from settings.json's colours
npx workbench-color-customizations-hwb write   # rewrite the colour block of .vscode/settings.json
npx workbench-color-customizations-hwb check   # exit 1, listing the IDs, when the two differ
```

`init` never overwrites a palette; read back from hex, a colour's hue can
differ from the value it was first written with by a tenth of a degree,
which gives the same hex.

`--palette=<file>` names another palette module. Only the
`workbench.colorCustomizations` value changes; every comment and other
setting in `settings.json` stays as it was.

## Trying a colour with sliders

```sh
npx workbench-color-customizations-hwb slide                       # sideBar.background
npx workbench-color-customizations-hwb slide statusBar.background  # any other colour ID
```

The command serves a page on this computer only and prints its address;
open it in a browser, VS Code's own included. Its sliders set the colour's
hue, whiteness and blackness, and `settings.json` follows, so the window
shows the colour while you move. The page gives the hex and the `new Hwb(…)`
to copy, and Reset brings back the colour from when the command started.
Ctrl+C stops it.

It is a preview: the palette stays as it was, so `check` reports the colour
as changed until you copy the value into the palette, or `write` puts the
palette's colour back. The colour must already be set in `settings.json`.

## Building on the package

An editor or another tool can use the parts below the palette:

```ts
import { expandHex } from '@fibber/workbench-color-customizations-hwb/hex'
import { palettePath } from '@fibber/workbench-color-customizations-hwb/palette'
import {
  registry,
  registryMeta,
} from '@fibber/workbench-color-customizations-hwb/registry'
import { writeSettingsColour } from '@fibber/workbench-color-customizations-hwb/settings'
```

- `/registry`: `registry` lists VS Code's colours by group, each with its
  description, its deprecation and whether it needs transparency;
  `writeRegistryId` joins a group and a name into the full ID, and
  `registryMeta` says which VS Code they come from.
- `/settings` works on the text of a `settings.json`: `readSettings`,
  `compareSettings`, `writeSettings` for the whole colour block, and
  `writeSettingsColour({ colour, id, text })` for one colour, keeping the
  comments inside the block, each beside its own colour. A new colour
  goes to its alphabetical place. It takes any ID,
  known to VS Code or not. Both writers throw on a `settings.json` that
  does not parse.
- `/palette`: `palettePath`, where a workspace keeps its palette. Where
  that file exists, `settings.json` is generated from it.
- `/hex`: `expandHex` turns `#rgb` and `#rgba` into the long form that
  `Hwb.fromHex` reads.

To bundle `/settings` with esbuild for Node, set
`mainFields: ['module', 'main']`: `jsonc-parser`'s CommonJS build does not
survive bundling.

## Linting a palette with taut

A palette is data written as code, so three of taut's rules don't fit it:
magic numbers (the numbers are the colours), top-level side effects (the
module builds its one value at load) and a devDependency imported (only
the developer's command loads it). The package carries their records:

```ts
import { buildPaletteDecision } from '@fibber/workbench-color-customizations-hwb/taut'

const taut: Project = buildProject({
  decision: [...buildPaletteDecision()],
  layer: buildLayerList({ engines: packageJson.engines.node }),
})
```

`buildPaletteDecision({ files })` scopes them to a palette elsewhere.
taut is an optional peer: projects linted otherwise never load this entry.

## The skill

`skill/` holds a Claude Code skill that drives the package from
conversation (retint, set up, move from vsc-palette's JSON tokens, mend a
refused colour), kept beside the API so both change in one commit. Link
it into `~/.claude/skills/workbench-color-customizations-hwb`. Its test cases are in
`skill/evals/`, in the layout `claude plugin eval` reads.

## License

Apache-2.0, copyright 2026 Konstantin Golov: see [LICENSE](LICENSE) and
[NOTICE](NOTICE).
