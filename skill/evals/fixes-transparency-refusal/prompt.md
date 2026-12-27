---
tags: [skill-creator]
max_turns: 25
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

i added a selection highlight colour to the palette and now npx workbench-color-customizations-hwb check just fails with this:

```text
the colour customizations have 1 problem:
  editor.selectionHighlightBackground needs transparency: give it an alpha below 1
```

what does it want? i just want a light olive highlight

Input files: .vscode/settings/workbench.colorCustomizations.ts
