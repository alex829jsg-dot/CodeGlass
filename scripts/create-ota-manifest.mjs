import { readFile, writeFile, readdir, rename } from "node:fs/promises";

const inputPath = process.argv[2] || "ota-build.json";
const version = process.argv[3];
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  throw new Error("OTA_VERSION must be a valid semantic version.");
}

const raw = await readFile(inputPath, "utf8");
let data;
try {
  data = JSON.parse(raw);
} catch {
  const first = raw.indexOf("{");
  const last = raw.lastIndexOf("}");
  if (first < 0 || last <= first) throw new Error("Capgo CLI did not return JSON output.");
  data = JSON.parse(raw.slice(first, last + 1));
}

const checksum = data.checksum || data.bundle?.checksum;
if (typeof checksum !== "string" || !/^[a-f0-9]{64}$/i.test(checksum)) {
  throw new Error("Capgo CLI did not return a valid SHA-256 checksum.");
}

const files = await readdir(".");
const zipPath = files.find(name => /^CodeGlass-OTA.*\.zip$/i.test(name));
if (!zipPath) throw new Error("Capgo CLI did not create the expected OTA ZIP file.");
if (zipPath !== "CodeGlass-OTA.zip") await rename(zipPath, "CodeGlass-OTA.zip");

await writeFile("ota-manifest.json", JSON.stringify({
  version,
  checksum: checksum.toLowerCase(),
  asset: "CodeGlass-OTA.zip"
}, null, 2) + "\n");
console.log("Validated OTA manifest for " + version);
