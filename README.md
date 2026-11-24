# hwb-workbench

A typed source of truth for a VS Code workspace's
`workbench.colorCustomizations`: the palette is a TypeScript module, its
colours `Hwb` values checked when they are made, its keys checked against
VS Code's colour registry, and `settings.json` is written from it.

```ts
export const colorCustomizations = new WorkbenchColorCustomizations({
  sideBar: {
    background: new Hwb(85, 9.45, 79.87),
  },
})
```

Work in progress: the skeleton only, so far.

## License

Apache-2.0, copyright 2026 Konstantin Golov: see [LICENSE](LICENSE) and
[NOTICE](NOTICE).
