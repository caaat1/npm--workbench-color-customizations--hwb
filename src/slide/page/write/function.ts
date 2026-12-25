import type { Hwb } from '../../../hwb/class.ts'
import { message } from '../../../message.ts'
import type { SlidePageChannel } from '../channel/type.ts'

type SlidePageWriteOptions = {
  readonly colour: Hwb
  readonly id: string
  readonly original: Hwb
}

const percentStep = 0.5
const percentMax = 100

type SlidePageRowWriteOptions = {
  readonly channel: SlidePageChannel
  readonly label: string
  readonly max?: number
  readonly step?: number
}

const { page } = message

function writeRow({
  channel,
  label,
  max = percentMax,
  step = percentStep,
}: SlidePageRowWriteOptions): string {
  const range = `min="0" max="${String(max)}" step="${String(step)}"`
  return `<label for="${channel}">${label}</label>
<input id="${channel}" type="range" ${range}>
<output id="${channel}-value" for="${channel}"></output>`
}

export function writeSlidePage({
  colour,
  id,
  original,
}: SlidePageWriteOptions): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${id}</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="/style.css">
<script type="module" src="/slide/page/script.js"></script>
</head>
<body data-colour="${colour.toHex()}" data-original="${original.toHex()}">
<main>
<h1>${id}</h1>
<div id="swatch"></div>
<form>
${writeRow({ channel: 'hue', label: page.hue, max: 359, step: 1 })}
${writeRow({ channel: 'whiteness', label: page.whiteness })}
${writeRow({ channel: 'blackness', label: page.blackness })}
</form>
<dl>
<dt>${page.palette}</dt><dd><code id="palette"></code></dd>
<dt>${page.hex}</dt><dd><code id="hex"></code></dd>
<dt>${page.file}</dt>
<dd id="status" role="status">${page.status.saved}</dd>
</dl>
<button id="reset" type="button">${page.reset}</button>
<p>${page.note}</p>
</main>
</body>
</html>
`
}
