import { Capacitor } from "@capacitor/core";
import { CapacitorUpdater } from "@capgo/capacitor-updater";

const RELEASES_API = "https://api.github.com/repos/alex829jsg-dot/CodeGlass/releases/latest";
const EXPECTED_ASSET = "CodeGlass-OTA.zip";

function isNative() {
  try {
    return Capacitor.isNativePlatform() && Boolean(CapacitorUpdater);
  } catch {
    return false;
  }
}

function isSemver(value) {
  return typeof value === "string" && /^\d+\.\d+\.\d+$/.test(value);
}

function isHttpsUrl(value) {
  return typeof value === "string" && /^https:\/\//i.test(value);
}

function isSha256(value) {
  return typeof value === "string" && /^[a-f0-9]{64}$/i.test(value);
}

function compareVersions(left, right) {
  if (!isSemver(left) || !isSemver(right)) return 0;
  const a = left.split(".").map(Number);
  const b = right.split(".").map(Number);
  for (let i = 0; i < 3; i += 1) {
    if (a[i] > b[i]) return 1;
    if (a[i] < b[i]) return -1;
  }
  return 0;
}

async function getCurrentVersion() {
  try {
    const current = await CapacitorUpdater.current();
    if (isSemver(current?.bundle?.version)) return current.bundle.version;
  } catch (error) {
    console.warn("No se pudo leer la versión OTA actual:", error);
  }
  try {
    const builtin = await CapacitorUpdater.getBuiltinVersion();
    const version = typeof builtin === "string" ? builtin : builtin?.version;
    if (isSemver(version)) return version;
  } catch (error) {
    console.warn("No se pudo leer la versión integrada:", error);
  }
  return "1.0.0";
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchLatestRelease() {
  const response = await fetchWithTimeout(RELEASES_API, {
    method: "GET",
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    }
  });
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Todavía no hay una actualización publicada.");
    }
    if (response.status === 403 || response.status === 429) {
      throw new Error("Límite temporal de consultas a GitHub alcanzado. Intenta más tarde.");
    }
    throw new Error(`GitHub respondió con HTTP ${response.status}.`);
  }

  const release = await response.json();
  if (release.draft || release.prerelease || !Array.isArray(release.assets)) {
    throw new Error("La publicación de actualización no es válida.");
  }

  const manifestAsset = release.assets.find(asset => asset.name === "ota-manifest.json");
  const bundleAsset = release.assets.find(asset => asset.name === EXPECTED_ASSET);
  if (
    !isHttpsUrl(manifestAsset?.browser_download_url) ||
    !isHttpsUrl(bundleAsset?.browser_download_url)
  ) {
    throw new Error("La publicación no contiene todos los archivos de actualización válidos.");
  }

  const manifestResponse = await fetchWithTimeout(manifestAsset.browser_download_url, {
    cache: "no-store"
  });
  if (!manifestResponse.ok) {
    throw new Error("No se pudo leer el manifiesto de actualización.");
  }

  const manifest = await manifestResponse.json();
  if (
    !isSemver(manifest.version) ||
    !isSha256(manifest.checksum) ||
    manifest.asset !== EXPECTED_ASSET
  ) {
    throw new Error("El manifiesto de actualización no superó la validación.");
  }

  return {
    version: manifest.version,
    checksum: manifest.checksum,
    url: bundleAsset.browser_download_url,
    notes: typeof release.body === "string" ? release.body.trim() : ""
  };
}

async function checkForUpdate() {
  if (!isNative()) return { available: false, unsupported: true };
  const latest = await fetchLatestRelease();
  const currentVersion = await getCurrentVersion();
  return {
    ...latest,
    currentVersion,
    available: compareVersions(latest.version, currentVersion) > 0
  };
}

async function applyUpdate(update) {
  if (!isNative()) {
    throw new Error("Las actualizaciones OTA requieren la aplicación Android instalada.");
  }
  if (!update || !isSemver(update.version) || !isHttpsUrl(update.url) || !isSha256(update.checksum)) {
    throw new Error("Los datos de la actualización no son válidos.");
  }
  const bundle = await CapacitorUpdater.download({
    url: update.url,
    version: update.version,
    checksum: update.checksum
  });
  if (!bundle?.id) throw new Error("La descarga no generó un paquete válido.");
  await CapacitorUpdater.set({ id: bundle.id });
}

async function notifyReady() {
  if (!isNative()) return;
  try {
    await CapacitorUpdater.notifyAppReady();
  } catch (error) {
    console.warn("No se pudo confirmar el inicio correcto del bundle:", error);
  }
}

window.CodeGlassUpdates = Object.freeze({
  isNative,
  checkForUpdate,
  applyUpdate,
  notifyReady
});
