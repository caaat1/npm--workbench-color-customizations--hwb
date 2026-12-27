import { Hwb, WorkbenchColorCustomizations } from '@fibber/workbench-color-customizations-hwb'

const chrome = new Hwb(85, 19.61, 56.86)
const text = new Hwb(0, 100, 0)
const debugging = new Hwb(265, 27.06, 27.45)

export const colorCustomizations = new WorkbenchColorCustomizations({
  chat: {
    findMatchBackground: chrome.withAlpha(0.4),
  },
  editorGroupHeader: {
    border: chrome.whiten(-12.17).blacken(27.45),
    tabsBackground: chrome.whiten(-6.02).blacken(16.47),
  },
  sideBar: {
    background: chrome.whiten(-10.16).blacken(23.01),
  },
  statusBar: {
    background: chrome.whiten(-5.89).blacken(12.59),
    debuggingBackground: debugging,
    foreground: text,
  },
  tab: {
    activeBackground: chrome,
  },
  titleBar: {
    activeBackground: chrome,
    activeForeground: text,
    inactiveBackground: chrome.whiten(-6.85).blacken(17.32),
  },
})
