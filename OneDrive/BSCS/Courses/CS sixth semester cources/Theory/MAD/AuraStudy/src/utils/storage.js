import AsyncStorage from '@react-native-async-storage/async-storage';

// Save any data by key
export const saveData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    console.error('Save error:', e);
  }
};

// Load data by key
export const loadData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('Load error:', e);
    return null;
  }
};

// Remove data by key
export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.error('Remove error:', e);
  }
};

// Clear everything from storage
export const clearAll = async () => {
  try {
    await AsyncStorage.clear();
  } catch (e) {
    console.error('Clear error:', e);
  }
};