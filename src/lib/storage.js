// One place that saves and loads the app's data.
// On the phone it uses a SQLite database (inside the app's private storage).
// If that is not available (browser preview, or any problem), it falls back to browser storage,
// so the app never crashes and never loses what it can still save.
import { Capacitor } from '@capacitor/core';

const PREFIX = 'learn-app:';
// Keys used by older versions of the app (browser storage). Copied once into the new storage.
const LEGACY = { progress: 'learn-app-progress', settings: 'learn-app-settings' };

let backend = null;
let detail = '';
let queue = Promise.resolve();

const messageOf = (error) => String((error && error.message) || error);

function browserBackend() {
  return {
    name: 'browser',
    async get(key) {
      return localStorage.getItem(PREFIX + key);
    },
    async set(key, value) {
      localStorage.setItem(PREFIX + key, value);
    },
    async remove(key) {
      localStorage.removeItem(PREFIX + key);
    }
  };
}

async function sqliteBackend() {
  const plugin = await import('@capgo/capacitor-data-storage-sqlite');
  // The plugin's object is named CapgoCapacitorDataStorageSqlite (older docs call it CapacitorDataStorageSqlite).
  const CapacitorDataStorageSqlite = plugin.CapgoCapacitorDataStorageSqlite || plugin.CapacitorDataStorageSqlite;
  if (!CapacitorDataStorageSqlite) {
    throw new Error('plugin object not found, available: ' + Object.keys(plugin).join(', '));
  }
  try {
    await CapacitorDataStorageSqlite.openStore({ database: 'learnapp', table: 'kv', encrypted: false, mode: 'no-encryption' });
  } catch (first) {
    await CapacitorDataStorageSqlite.openStore({ database: 'learnapp', table: 'kv' });
  }
  // Prove that the database really works before trusting it.
  await CapacitorDataStorageSqlite.set({ key: '__check', value: 'ok' });
  const check = await CapacitorDataStorageSqlite.get({ key: '__check' });
  if (!check || check.value !== 'ok') throw new Error('the SQLite self-check failed');
  return {
    name: 'sqlite',
    async get(key) {
      try {
        const result = await CapacitorDataStorageSqlite.get({ key });
        return result && result.value ? result.value : null;
      } catch (error) {
        return null; // some versions reject when the key does not exist
      }
    },
    async set(key, value) {
      await CapacitorDataStorageSqlite.set({ key, value });
    },
    async remove(key) {
      await CapacitorDataStorageSqlite.remove({ key });
    }
  };
}

async function migrateLegacy() {
  for (const [key, legacyKey] of Object.entries(LEGACY)) {
    try {
      if (await backend.get(key)) continue;
      const raw = localStorage.getItem(legacyKey);
      if (!raw) continue;
      JSON.parse(raw); // only copy valid data
      await backend.set(key, raw);
    } catch (error) {
      console.warn('Skipped copying old data for', key, error);
    }
  }
}

export async function initStorage() {
  if (backend) return;
  try {
    if (Capacitor.isNativePlatform()) {
      backend = await sqliteBackend();
      detail = 'OK';
    } else {
      detail = 'platform: ' + Capacitor.getPlatform();
    }
  } catch (error) {
    console.warn('SQLite is not available, using browser storage', error);
    detail = 'SQLite error: ' + messageOf(error);
    backend = null;
  }
  if (!backend) backend = browserBackend();
  await migrateLegacy();
}

export function storageName() {
  return backend ? backend.name : 'none';
}

// Short technical note shown in the settings screen (helps us find problems quickly).
export function storageDetail() {
  return detail;
}

export async function getJSON(key, fallback = null) {
  try {
    const text = await backend.get(key);
    return text ? JSON.parse(text) : fallback;
  } catch (error) {
    console.warn('Could not read', key, error);
    return fallback;
  }
}

// Saves happen one after another, so an older save can never overwrite a newer one.
export function setJSON(key, value) {
  const text = JSON.stringify(value);
  queue = queue
    .then(() => backend.set(key, text))
    .catch((error) => console.warn('Could not save', key, error));
  return queue;
}
