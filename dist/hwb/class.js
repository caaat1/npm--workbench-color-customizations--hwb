var _a;
const hueTurn = 360;
const hueSector = 60;
const sectorCount = hueTurn / hueSector;
const sectorGreen = 2;
const sectorBlue = 4;
const percentMax = 100;
const byteMax = 255;
const hexRadix = 16;
const hexByteWidth = 2;
const rgbByteCount = 3;
const byteIndex = { blue: 2, green: 1, red: 0 };
const precisionHue = 1;
const precisionPercent = 2;
const precisionAlpha = 3;
const patternHexDigit = /^[\da-f]+$/iv;
function roundTo(value, decimals) {
    return Number(value.toFixed(decimals));
}
function assertStep(step, label) {
    if (!Number.isFinite(step)) {
        throw new RangeError(`${label} ${String(step)} is not a finite step`);
    }
}
function settleHue(hue) {
    const turned = ((hue % hueTurn) + hueTurn) % hueTurn;
    return roundTo(turned, precisionHue) % hueTurn;
}
function clampPercent(value) {
    return roundTo(Math.min(percentMax, Math.max(0, value)), precisionPercent);
}
function settle({ blackness, hue, whiteness }) {
    const white = clampPercent(whiteness);
    const black = clampPercent(blackness);
    if (white + black <= percentMax) {
        return { blackness: black, hue: settleHue(hue), whiteness: white };
    }
    const grey = roundTo((white / (white + black)) * percentMax, precisionPercent);
    return {
        blackness: roundTo(percentMax - grey, precisionPercent),
        hue: settleHue(hue),
        whiteness: grey,
    };
}
function assertChannel({ decimals, label, max, value }) {
    if (!Number.isFinite(value) || value < 0 || value > max) {
        throw new RangeError(`${label} ${String(value)} is outside 0 to ${String(max)}`);
    }
    if (roundTo(value, decimals) !== value) {
        throw new RangeError(`${label} ${String(value)} has more than ${String(decimals)} decimals, ` +
            'finer than a hex colour holds');
    }
}
function assertHue(hue) {
    assertChannel({
        decimals: precisionHue,
        label: 'hue',
        max: hueTurn,
        value: hue,
    });
    if (hue === hueTurn) {
        throw new RangeError('hue 360 is written 0');
    }
}
function readSector(hue, value, low) {
    const sector = Math.floor(hue / hueSector);
    const fraction = hue / hueSector - sector;
    const rising = low + (value - low) * fraction;
    const falling = value - (value - low) * fraction;
    const rows = [
        { blue: low, green: rising, red: value },
        { blue: low, green: value, red: falling },
        { blue: rising, green: value, red: low },
        { blue: value, green: falling, red: low },
        { blue: value, green: low, red: rising },
        { blue: falling, green: low, red: value },
    ];
    const row = rows.at(sector);
    if (row === undefined) {
        throw new RangeError(`hue ${String(hue)} has no sector`);
    }
    return row;
}
function writeByte(fraction) {
    return Math.round(fraction * byteMax)
        .toString(hexRadix)
        .padStart(hexByteWidth, '0');
}
function readHue({ blue, green, red }) {
    const max = Math.max(red, green, blue);
    const spread = max - Math.min(red, green, blue);
    if (spread === 0) {
        return 0;
    }
    if (max === red) {
        return hueSector * ((((green - blue) / spread) % sectorCount) + sectorCount);
    }
    if (max === green) {
        return hueSector * ((blue - red) / spread + sectorGreen);
    }
    return hueSector * ((red - green) / spread + sectorBlue);
}
function readHueRounded(channels) {
    return roundTo(readHue(channels) % hueTurn, precisionHue);
}
function readByte(digits, index) {
    const start = index * hexByteWidth;
    const byte = digits.slice(start, start + hexByteWidth);
    return Number.parseInt(byte, hexRadix) / byteMax;
}
function readAlpha(digits, hasAlpha) {
    if (hasAlpha) {
        return readByte(digits, rgbByteCount);
    }
    return 1;
}
function readHex(hex) {
    const digits = hex.slice(1);
    const hasAlpha = digits.length === (rgbByteCount + 1) * hexByteWidth;
    const isRgb = digits.length === rgbByteCount * hexByteWidth;
    const isWellFormed = hex.startsWith('#') && (isRgb || hasAlpha) && patternHexDigit.test(digits);
    if (!isWellFormed) {
        throw new SyntaxError(`${hex} is not a #rrggbb or #rrggbbaa colour`);
    }
    return {
        alpha: readAlpha(digits, hasAlpha),
        blue: readByte(digits, byteIndex.blue),
        green: readByte(digits, byteIndex.green),
        red: readByte(digits, byteIndex.red),
    };
}
export class Hwb {
    blackness;
    hue;
    whiteness;
    #alpha = 1;
    constructor(hue, whiteness, blackness) {
        assertHue(hue);
        for (const [label, value] of [
            ['whiteness', whiteness],
            ['blackness', blackness],
        ]) {
            assertChannel({
                decimals: precisionPercent,
                label,
                max: percentMax,
                value,
            });
        }
        if (roundTo(whiteness + blackness, precisionPercent) > percentMax) {
            throw new RangeError(`whiteness ${String(whiteness)} and blackness ${String(blackness)} ` +
                'add up past 100; their grey is written with a sum of 100');
        }
        this.hue = hue;
        this.whiteness = whiteness;
        this.blackness = blackness;
        Object.freeze(this);
    }
    get alpha() {
        return this.#alpha;
    }
    static fromHex(hex) {
        const { alpha, blue, green, red } = readHex(hex);
        const channels = { blue, green, red };
        const colour = new _a(readHueRounded(channels), roundTo(Math.min(red, green, blue) * percentMax, precisionPercent), roundTo((1 - Math.max(red, green, blue)) * percentMax, precisionPercent));
        return colour.withAlpha(roundTo(alpha, precisionAlpha));
    }
    blacken(points) {
        assertStep(points, 'blacken');
        return this.#derive({ ...this.#read(), blackness: this.blackness + points });
    }
    rotate(degrees) {
        assertStep(degrees, 'rotate');
        return this.#derive({ ...this.#read(), hue: this.hue + degrees });
    }
    toHex() {
        const white = this.whiteness / percentMax;
        const black = this.blackness / percentMax;
        const alpha = writeByte(this.#alpha);
        const { blue, green, red } = readSector(this.hue, 1 - black, white);
        return `#${writeByte(red)}${writeByte(green)}${writeByte(blue)}${alpha}`;
    }
    toString() {
        const base = `${String(this.hue)} ${String(this.whiteness)}% ` +
            `${String(this.blackness)}%`;
        if (this.#alpha === 1) {
            return `hwb(${base})`;
        }
        return `hwb(${base} / ${String(this.#alpha)})`;
    }
    whiten(points) {
        assertStep(points, 'whiten');
        return this.#derive({ ...this.#read(), whiteness: this.whiteness + points });
    }
    withAlpha(alpha) {
        assertChannel({
            decimals: precisionAlpha,
            label: 'alpha',
            max: 1,
            value: alpha,
        });
        const next = new _a(this.hue, this.whiteness, this.blackness);
        next.#alpha = alpha;
        return next;
    }
    #derive(channels) {
        const { blackness, hue, whiteness } = settle(channels);
        const next = new _a(hue, whiteness, blackness);
        next.#alpha = this.#alpha;
        return next;
    }
    #read() {
        return {
            blackness: this.blackness,
            hue: this.hue,
            whiteness: this.whiteness,
        };
    }
}
_a = Hwb;
