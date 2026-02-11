import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  FAVORITES: '@biblia_favorites',
  SETTINGS: '@biblia_settings',
  LAST_READ: '@biblia_last_read',
};

export async function getFavorites() {
  const data = await AsyncStorage.getItem(KEYS.FAVORITES);
  return data ? JSON.parse(data) : [];
}

export async function saveFavorites(favorites) {
  await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
}

export async function getSettings() {
  const data = await AsyncStorage.getItem(KEYS.SETTINGS);
  return data ? JSON.parse(data) : null;
}

export async function saveSettings(settings) {
  await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
}

export async function getLastRead() {
  const data = await AsyncStorage.getItem(KEYS.LAST_READ);
  return data ? JSON.parse(data) : null;
}

export async function saveLastRead(info) {
  await AsyncStorage.setItem(KEYS.LAST_READ, JSON.stringify(info));
}
