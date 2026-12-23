import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Read one demo snapshot from the platform storage adapter.
 */
export function readSnapshot(key: string): Promise<string | null> {
  return AsyncStorage.getItem(key);
}

/**
 * Persist a serialized snapshot without exposing storage to presentation components.
 */
export function writeSnapshot(key: string, snapshot: string): Promise<void> {
  return AsyncStorage.setItem(key, snapshot);
}
