type MessageIdOption = Readonly<{
  id: string
}>

type MessageStartOption = MessageIdOption &
  Readonly<{
    url: string
  }>

export const message = {
  cli: {
    slideIdUnknown: ({ id }: MessageIdOption): string =>
      `${id} is no colour VS Code knows\n`,
    slideStart: ({ id, url }: MessageStartOption): string =>
      `${id} follows the sliders at ${url}\nCtrl+C stops the server\n`,
  },
  error: {
    slideColourUnset: ({ id }: MessageIdOption): string =>
      `settings.json sets no hex colour for ${id}; give it one first`,
  },
  page: {
    blackness: 'Blackness',
    file: 'settings.json',
    hex: 'Hex',
    hue: 'Hue',
    note: `Written to settings.json only. If a palette generates that file,
copy the palette value into it to keep the colour.`,
    palette: 'Palette',
    reset: 'Reset',
    status: {
      offline: 'Not saved: the server has stopped.',
      saved: 'Saved',
      saving: 'Saving…',
    },
    whiteness: 'Whiteness',
  },
} as const
