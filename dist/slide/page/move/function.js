import { Hwb } from "../../../hwb/class.js";
const percentMax = 100;
const precisionPercent = 2;
function yieldTo(value, other) {
    const room = Number((percentMax - value).toFixed(precisionPercent));
    return Math.min(other, room);
}
function moveOpaque({ channel, colour, value }) {
    const { blackness, hue, whiteness } = colour;
    if (channel === 'hue') {
        return new Hwb(value, whiteness, blackness);
    }
    if (channel === 'whiteness') {
        return new Hwb(hue, value, yieldTo(value, blackness));
    }
    return new Hwb(hue, yieldTo(value, whiteness), value);
}
export function moveSlide(options) {
    return moveOpaque(options).withAlpha(options.colour.alpha);
}
