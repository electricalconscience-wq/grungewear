import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Thin JSON read/write helpers over AsyncStorage. Every failure is caught and
 * logged rather than thrown, so a corrupted or unavailable device store
 * degrades to "empty" instead of crashing the app.
 */
export async function readJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`[rewear/storage] failed to read "${key}"`, error);
    return fallback;
  }
}

export async function writeJSON<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`[rewear/storage] failed to write "${key}"`, error);
  }
}

export async function removeKey(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.warn(`[rewear/storage] failed to remove "${key}"`, error);
  }
}

export async function removeKeys(keys: string[]): Promise<void> {
  try {
    await AsyncStorage.removeMany(keys);
  } catch (error) {
    console.warn('[rewear/storage] failed to remove keys', keys, error);
  }
}
