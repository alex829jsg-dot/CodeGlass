import { copyFile, mkdir, access } from "node:fs/promises";
import { constants } from "node:fs";
import { build } from "esbuild";

const source = new URL("../index.html", import.meta.url);
const outputDir = new URL("../www/", import.meta.url);
const output = new URL("../www/index.html", import.meta.url);

await access(source, constants.R_OK);
await mkdir(outputDir, { recursive: true });
await copyFile(source, output);

await build({
  entryPoints: [new URL("./updater-entry.js", import.meta.url).pathname],
  bundle: true,
  platform: "browser",
  format: "iife",
  target: ["es2020"],
  outfile: new URL("../www/updater.bundle.js", import.meta.url).pathname,
  minify: true,
  legalComments: "none"
});

console.log("Web assets and CodeGlass OTA updater prepared in www/.");
