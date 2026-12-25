export const slidePageStyle = `:root {
  color-scheme: light dark;
  font-family: system-ui, sans-serif;
}

main {
  max-width: 32em;
  padding: 1em;
}

h1 {
  font-size: 1.25em;
}

#swatch {
  background: hwb(var(--hue) var(--whiteness) var(--blackness) / var(--alpha));
  border: 1px solid GrayText;
  border-radius: 0.5em;
  height: 5em;
}

form {
  align-items: center;
  display: grid;
  gap: 1em;
  grid-template-columns: max-content 1fr 4em;
  margin-block: 1.5em;
}

form output {
  font-variant-numeric: tabular-nums;
  text-align: right;
}

input {
  appearance: none;
  border: 1px solid GrayText;
  border-radius: 0.75em;
  height: 1.5em;
  margin: 0;
  min-width: 0;
}

input:focus-visible {
  outline: 0.2em solid Highlight;
  outline-offset: 0.2em;
}

input::-webkit-slider-thumb {
  appearance: none;
  background: white;
  border: 1px solid black;
  border-radius: 0.4em;
  height: 2em;
  width: 0.8em;
}

#hue {
  background: linear-gradient(
    to right,
    hwb(0 var(--whiteness) var(--blackness)),
    hwb(60 var(--whiteness) var(--blackness)),
    hwb(120 var(--whiteness) var(--blackness)),
    hwb(180 var(--whiteness) var(--blackness)),
    hwb(240 var(--whiteness) var(--blackness)),
    hwb(300 var(--whiteness) var(--blackness)),
    hwb(360 var(--whiteness) var(--blackness))
  );
}

#whiteness {
  background: linear-gradient(
    to right,
    hwb(var(--hue) 0% var(--blackness)),
    hwb(var(--hue) calc(100% - var(--blackness)) var(--blackness))
      calc(100% - var(--blackness)),
    white
  );
}

#blackness {
  background: linear-gradient(
    to right,
    hwb(var(--hue) var(--whiteness) 0%),
    hwb(var(--hue) var(--whiteness) calc(100% - var(--whiteness)))
      calc(100% - var(--whiteness)),
    black
  );
}

dl {
  display: grid;
  gap: 0.5em 1em;
  grid-template-columns: max-content 1fr;
}

dd {
  margin: 0;
}

code {
  font-size: 1.1em;
  user-select: all;
}

button {
  font: inherit;
  margin-right: 0.5em;
  padding: 0.25em 1em;
}
`;
