import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const DEV_LOG = (msg: string, ...args: any[]) => {
  if (__DEV__) {
    console.log(`[Storage] ${msg}`, ...args);
  }
};

const isWeb = Platform.OS === 'web';

async function webGetItemAsync(key: string): Promise<string | null> {
  try {
    const value = localStorage.getItem(key);
    return value;
  } catch (e) {
    DEV_LOG(`Web get failed for ${key}`, e);
    return null;
  }
}

async function webSetItemAsync(key: string, value: string): Promise<void> {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    DEV_LOG(`Web set failed for ${key}`, e);
    throw e;
  }
}

async function webDeleteItemAsync(key: string): Promise<void> {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    DEV_LOG(`Web delete failed for ${key}`, e);
  }
}

export async function getItemAsync(key: string): Promise<string | null> {
  if (isWeb) {
    return webGetItemAsync(key);
  }
  return SecureStore.getItemAsync(key);
}

export async function setItemAsync(key: string, value: string): Promise<void> {
  if (isWeb) {
    return webSetItemAsync(key, value);
  }
  return SecureStore.setItemAsync(key, value);
}

export async function deleteItemAsync(key: string): Promise<void> {
  if (isWeb) {
    return webDeleteItemAsync(key);
  }
  return SecureStore.deleteItemAsync(key);
}

export async function loadJson<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await getItemAsync(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch (e) {
    DEV_LOG(`Failed to load ${key}`, e);
    await deleteItemAsync(key);
    return fallback;
  }
}

export async function saveJson<T>(key: string, value: T): Promise<void> {
  try {
    await setItemAsync(key, JSON.stringify(value));
  } catch (e) {
    DEV_LOG(`Failed to save ${key}`, e);
    throw e;
  }
}

export async function loadString(key: string, fallback: string): Promise<string> {
  try {
    const raw = await getItemAsync(key);
    return raw ?? fallback;
  } catch (e) {
    DEV_LOG(`Failed to load string ${key}`, e);
    return fallback;
  }
}

export async function saveString(key: string, value: string): Promise<void> {
  try {
    await setItemAsync(key, value);
  } catch (e) {
    DEV_LOG(`Failed to save string ${key}`, e);
    throw e;
  }
}
