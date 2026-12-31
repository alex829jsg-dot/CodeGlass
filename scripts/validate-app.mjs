import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const staticIds = [...html.matchAll(/\\bid="([^"]+)"/g)]
  .map(match => match[1])
  .filter(id => !id.includes("${"));
const duplicateIds = staticIds.filter((id, index) => staticIds.indexOf(id) !== index);
const referencedIds = [...html.matchAll(/getElementById\\(['"]([^'"]+)['"]\\)/g)]
  .map(match => match[1]);
const missingIds = [...new Set(referencedIds.filter(id => !staticIds.includes(id)))];
const responsiveUtilities = [...html.matchAll(/\\b(?:sm|md|lg|xl|2xl):[^\\s"'\x60]+/g)];
const requiredIds = [
  "view-studio",
  "view-models",
  "view-files",
  "view-settings",
  "tab-studio",
  "tab-models",
  "tab-files",
  "tab-settings",
  "prompt-form",
  "prompt-input",
  "send-btn",
  "update-modal"
];
const missingRequired = requiredIds.filter(id => !staticIds.includes(id));

const failures = [];
if (duplicateIds.length) failures.push("Duplicate static IDs: " + [...new Set(duplicateIds)].join(", "));
if (missingIds.length) failures.push("Missing getElementById targets: " + missingIds.join(", "));
if (responsiveUtilities.length) failures.push("Desktop/tablet responsive utility classes remain.");
if (missingRequired.length) failures.push("Required mobile UI elements missing: " + missingRequired.join(", "));
if (!html.includes('class="app-bottom-nav"')) failures.push("Persistent mobile bottom navigation is missing.");
if (!html.includes("Phone-only product layout")) failures.push("Mobile-only layout rules are missing.");

if (failures.length) {
  for (const failure of failures) console.error("FAIL: " + failure);
  process.exitCode = 1;
} else {
  console.log("CodeGlass mobile structure validated: IDs, navigation, composer and mobile-only layout.");
}
