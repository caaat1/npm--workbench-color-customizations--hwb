import { pathToFileURL } from 'node:url'

import { WorkbenchColorCustomizations } from '../../workbench/colorCustomizations/class.ts'

const exportName = 'colorCustomizations'

export async function readPalette(
  file: string
): Promise<WorkbenchColorCustomizations> {
  /* eslint-disable-next-line import-x/no-dynamic-require --
     the command loads the developer's own palette module */
  const module: unknown = await import(pathToFileURL(file).href)
  const palette: unknown = Reflect.get(new Object(module), exportName)
  if (!(palette instanceof WorkbenchColorCustomizations)) {
    throw new TypeError(
      `${file} exports no ${exportName} made with WorkbenchColorCustomizations`
    )
  }
  return palette
}
