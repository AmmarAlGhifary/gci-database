/**
 * GCIStorage — A typed localStorage wrapper (SharedPreferences-style).
 *
 * Usage:
 *   const items = GCIStorage.load<MyType[]>('myKey', defaultValue);
 *   GCIStorage.save('myKey', items);
 *   GCIStorage.remove('myKey');
 */

/** Well-known storage keys used across the application. */
export const StorageKeys = {
  PERSONNEL: 'gci-assets-ts',
  ANOMALIES: 'gciAnomalyDatabase',
} as const;

export type StorageKey = (typeof StorageKeys)[keyof typeof StorageKeys];

export const GCIStorage = {
  /**
   * Load a value from localStorage, falling back to `fallback` if the key
   * is missing or the stored JSON is corrupt.
   */
  load<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        return JSON.parse(raw) as T;
      }
    } catch (e) {
      console.error(`[GCIStorage] Failed to parse key "${key}"`, e);
    }
    return fallback;
  },

  /** Persist a value to localStorage as JSON. */
  save<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  },

  /** Remove a key from localStorage. */
  remove(key: string): void {
    localStorage.removeItem(key);
  },

  /** Clear ALL GCI keys (useful for a full database reset). */
  clearAll(): void {
    Object.values(StorageKeys).forEach(k => localStorage.removeItem(k));
  },
};
