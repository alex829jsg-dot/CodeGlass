import { createHash } from "node:crypto";
import { readFile, writeFile, access } from "node:fs/promises";
import { resolve } from "node:path";

const version = process.argv[2];
const zipName = "CodeGlass-OTA.zip";
const zipPath = resolve(zipName);
const manifestPath = resolve("ota-manifest.json");

if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  throw new Error("OTA_VERSION must be a valid semantic version (e.g. 1.0.42).");
}

await access(zipPath);
const zip = await readFile(zipPath);

// Local file header (0x04034b50) y mínimo tamaño válido de un ZIP.
if (zip.length < 22 || zip.readUInt32LE(0) !== 0x04034b50) {
  throw new Error("OTA ZIP is missing or invalid (bad header).");
}

// Verifica que exista la firma End of Central Directory (0x06054b50) al final.
const searchStart = Math.max(0, zip.length - 65557);
let hasEocd = false;
for (let i = zip.length - 22; i >= searchStart; i -= 1) {
  if (zip.readUInt32LE(i) === 0x06054b50) {
    hasEocd = true;
    break;
  }
}
if (!hasEocd) {
  throw new Error("OTA ZIP is incomplete or corrupted (missing EOCD).");
}

const checksum = createHash("sha256").update(zip).digest("hex");

await writeFile(
  manifestPath,
  JSON.stringify(
    {
      version,
      checksum,
      asset: zipName
    },
    null,
    2
  ) + "\n",
  "utf8"
);

console.log("Validated OTA ZIP and generated SHA-256 manifest for " + version);
