import { createHash } from "node:crypto";
import { readFile, writeFile, access } from "node:fs/promises";

const version = process.argv[2];
const zipPath = "CodeGlass-OTA.zip";
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  throw new Error("OTA_VERSION must be a valid semantic version.");
}

await access(zipPath);
const zip = await readFile(zipPath);
if (zip.length < 22 || zip.readUInt32LE(0) !== 0x04034b50) {
  throw new Error("OTA ZIP is missing or invalid.");
}
const checksum = createHash("sha256").update(zip).digest("hex");

await writeFile("ota-manifest.json", JSON.stringify({
  version,
  checksum,
  asset: zipPath
}, null, 2) + "\n");
console.log("Validated OTA ZIP and generated SHA-256 manifest for " + version);
