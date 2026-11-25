var __rewriteRelativeImportExtension = (this && this.__rewriteRelativeImportExtension) || function (path, preserveJsx) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
        return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (m, tsx, d, ext, cm) {
            return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : (d + ext + "." + cm.toLowerCase() + "js");
        });
    }
    return path;
};
import { pathToFileURL } from 'node:url';
import { WorkbenchColorCustomizations } from "../../workbench/colorCustomizations/class.js";
const exportName = 'colorCustomizations';
export async function readPalette(file) {
    /* eslint-disable-next-line import-x/no-dynamic-require --
       the command loads the developer's own palette module */
    const module = await import(__rewriteRelativeImportExtension(pathToFileURL(file).href));
    const palette = Reflect.get(new Object(module), exportName);
    if (!(palette instanceof WorkbenchColorCustomizations)) {
        throw new TypeError(`${file} exports no ${exportName} made with WorkbenchColorCustomizations`);
    }
    return palette;
}
