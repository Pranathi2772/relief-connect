// src/storage.js

export const STORAGE_KEYS = {
  USERS: "relief_users",
  CURRENT_USER: "relief_current_user",
  DRIVES: "relief_drives",
  DONATIONS: "relief_donations",
  REQUESTS: "relief_requests",
};

export function loadData(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Error loading", key, e);
    return [];
  }
}

export function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Error saving", key, e);
  }
}
