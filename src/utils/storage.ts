/**
 * Storage Utilities
 * Abstraction layer for LocalStorage with error handling
 */

const STORAGE_KEY = 'todo-app-data';

/**
 * Safely get data from localStorage
 */
export function getStorageData<T>(key: string = STORAGE_KEY, defaultValue: T): T {
    try {
        const item = localStorage.getItem(key);
        if (item === null) {
            return defaultValue;
        }
        return JSON.parse(item) as T;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return defaultValue;
    }
}

/**
 * Safely set data to localStorage
 */
export function setStorageData<T>(key: string = STORAGE_KEY, value: T): boolean {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('Error writing to localStorage:', error);
        return false;
    }
}

/**
 * Remove data from localStorage
 */
export function removeStorageData(key: string = STORAGE_KEY): boolean {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
    }
}

/**
 * Clear all app data from localStorage
 */
export function clearStorageData(): boolean {
    try {
        localStorage.removeItem(STORAGE_KEY);
        return true;
    } catch (error) {
        console.error('Error clearing localStorage:', error);
        return false;
    }
}
