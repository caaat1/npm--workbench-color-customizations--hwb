import { Hwb } from "../../hwb/class.js";
import { message } from "../../message.js";
import { moveSlide } from "./move/function.js";
const saveInterval = 100;
const { page } = message;
const { status: { offline, saved, saving }, } = page;
function findElement(id) {
    const element = document.querySelector(`#${CSS.escape(id)}`);
    if (element instanceof HTMLElement) {
        return element;
    }
    throw new Error(`the page has no #${id}`);
}
function findSlider(channel) {
    const slider = findElement(channel);
    if (slider instanceof HTMLInputElement) {
        return slider;
    }
    throw new TypeError(`#${channel} is no input`);
}
function writePaletteValue({ alpha, blackness, hue, whiteness }) {
    const channels = [hue, whiteness, blackness].join(', ');
    const opaque = `new Hwb(${channels})`;
    if (alpha === 1) {
        return opaque;
    }
    return `${opaque}.withAlpha(${String(alpha)})`;
}
const rowList = [
    {
        channel: 'hue',
        output: findElement('hue-value'),
        read: ({ hue }) => hue,
        slider: findSlider('hue'),
        unit: '°',
    },
    {
        channel: 'whiteness',
        output: findElement('whiteness-value'),
        read: ({ whiteness }) => whiteness,
        slider: findSlider('whiteness'),
        unit: '%',
    },
    {
        channel: 'blackness',
        output: findElement('blackness-value'),
        read: ({ blackness }) => blackness,
        slider: findSlider('blackness'),
        unit: '%',
    },
];
const palette = findElement('palette');
const hex = findElement('hex');
const reset = findElement('reset');
const status = findElement('status');
const { body } = document;
const { dataset: { colour: startHex = '', original: originalHex = '' }, } = body;
const original = Hwb.fromHex(originalHex);
const state = { colour: Hwb.fromHex(startHex) };
function showColour(colour) {
    const { documentElement: { style }, } = document;
    style.setProperty('--alpha', String(colour.alpha));
    for (const { channel, output, read, slider, unit } of rowList) {
        const value = String(read(colour));
        style.setProperty(`--${channel}`, `${value}${unit.replace('°', 'deg')}`);
        slider.value = value;
        output.textContent = `${value}${unit}`;
    }
    palette.textContent = writePaletteValue(colour);
    hex.textContent = colour.toHex();
}
async function sendColour(colour) {
    const response = await fetch('/colour', {
        body: colour.toHex(),
        method: 'PUT',
    });
    if (response.ok) {
        return saved;
    }
    return await response.text();
}
async function saveColour(colour) {
    try {
        return await sendColour(colour);
    }
    catch {
        return offline;
    }
}
async function wait(duration) {
    const { promise, resolve } = Promise.withResolvers();
    setTimeout(resolve, duration);
    await promise;
}
const changeStream = new ReadableStream({
    start: (controller) => {
        function change(colour) {
            state.colour = colour;
            showColour(colour);
            status.textContent = saving;
            controller.enqueue(colour);
        }
        for (const { channel, slider } of rowList) {
            slider.addEventListener('input', () => {
                const { colour } = state;
                change(moveSlide({ channel, colour, value: slider.valueAsNumber }));
            });
        }
        reset.addEventListener('click', () => {
            change(original);
        });
    },
});
const saveStream = new TransformStream({
    transform: async (colour) => {
        if (colour !== state.colour) {
            return;
        }
        const text = await saveColour(colour);
        if (colour === state.colour) {
            status.textContent = text;
        }
        await wait(saveInterval);
    },
}, undefined, new CountQueuingStrategy({ highWaterMark: 1 }));
showColour(state.colour);
changeStream.pipeThrough(saveStream);
