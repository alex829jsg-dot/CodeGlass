import { copyFile, mkdir, access } from "node:fs/promises";
import { constants } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const sourceUrl = new URL("../index.html", import.meta.url);
const outputDirUrl = new URL("../www/", import.meta.url);
const outputUrl = new URL("../www/index.html", import.meta.url);
const entryPath = fileURLToPath(new URL("./updater-entry.js", import.meta.url));
const outfilePath = fileURLToPath(new URL("../www/updater.bundle.js", import.meta.url));

await access(sourceUrl, constants.R_OK);
await mkdir(outputDirUrl, { recursive: true });
await copyFile(sourceUrl, outputUrl);

await build({
  entryPoints: [entryPath],
  bundle: true,
  platform: "browser",
  format: "iife",
  target: ["es2020"],
  outfile: outfilePath,
  minify: true,
  legalComments: "none"
});

console.log("Web assets and CodeGlass OTA updater prepared in www/.");
