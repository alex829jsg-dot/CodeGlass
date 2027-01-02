import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

// Elimina comentarios HTML para evitar falsos positivos en la validación.
const htmlWithoutComments = html.replace(/<!--[\s\S]*?-->/g, "");

const staticIds = [...htmlWithoutComments.matchAll(/\bid="([^"]+)"/g)]
  .map(match => match[1])
  .filter(id => !id.includes("${"));

const seenIds = new Set();
const duplicateSet = new Set();
for (const id of staticIds) {
  if (seenIds.has(id)) duplicateSet.add(id);
  seenIds.add(id);
}
const duplicateIds = [...duplicateSet];

const referencedIds = [...htmlWithoutComments.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)]
  .map(match => match[1]);
const missingIds = [...new Set(referencedIds.filter(id => !seenIds.has(id)))];

// Busca prefijos responsivos solo dentro de atributos class="..." reales.
const responsiveUtilities = [];
for (const classMatch of htmlWithoutComments.matchAll(/\bclass="([^"]+)"/g)) {
  const hits = classMatch[1].match(/\b(?:sm|md|lg|xl|2xl):[^\s]+/g);
  if (hits) responsiveUtilities.push(...hits);
}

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
const missingRequired = requiredIds.filter(id => !seenIds.has(id));

const failures = [];
if (duplicateIds.length) {
  failures.push("Duplicate static IDs: " + duplicateIds.join(", "));
}
if (missingIds.length) {
  failures.push("Missing getElementById targets: " + missingIds.join(", "));
}
if (responsiveUtilities.length) {
  failures.push("Desktop/tablet responsive utility classes remain: " + [...new Set(responsiveUtilities)].join(", "));
}
if (missingRequired.length) {
  failures.push("Required mobile UI elements missing: " + missingRequired.join(", "));
}
if (!htmlWithoutComments.includes('class="app-bottom-nav"')) {
  failures.push("Persistent mobile bottom navigation is missing.");
}
if (!html.includes("Phone-only product layout")) {
  failures.push("Mobile-only layout rules are missing.");
}

if (failures.length) {
  for (const failure of failures) console.error("FAIL: " + failure);
  process.exitCode = 1;
} else {
  console.log("CodeGlass mobile structure validated: IDs, navigation, composer and mobile-only layout.");
}
