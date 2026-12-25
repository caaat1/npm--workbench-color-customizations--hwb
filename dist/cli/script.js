#!/usr/bin/env node
import { runCli } from "./run/function.js";
const argvStart = 2;
try {
    const { code, done, output } = await runCli({
        argv: process.argv.slice(argvStart),
        cwd: process.cwd(),
    });
    process.stdout.write(output);
    process.exitCode = code;
    await done;
}
catch (error) {
    const message = String(Reflect.get(new Object(error), 'message'));
    process.stderr.write(`${message}\n`);
    process.exitCode = 1;
}
