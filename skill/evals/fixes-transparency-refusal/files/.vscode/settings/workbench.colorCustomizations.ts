import { Hwb, WorkbenchColorCustomizations } from '@fibber/hwb-workbench'

const chrome = new Hwb(85, 19.61, 56.86)

export const colorCustomizations = new WorkbenchColorCustomizations({
  editor: {
    selectionHighlightBackground: chrome.whiten(20),
  },
  tab: {
    activeBackground: chrome,
  },
  titleBar: {
    activeBackground: chrome,
  },
})
