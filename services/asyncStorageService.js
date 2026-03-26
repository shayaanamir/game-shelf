import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
    FAVORITES: '@gameshelf/favorites',
    USER_PREFS: '@gameshelf/user_prefs',
};

// ── Favorites ───────────────────────────────────────────────

/**
 * Saves the favorites array to AsyncStorage.
 * @param {string[]} ids - Array of game name strings that are favorited
 */
export async function saveFavorites(ids) {
    try {
        await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(ids));
    } catch (error) {
        console.error('[AsyncStorage] Failed to save favorites:', error);
    }
}

/**
 * Loads the favorites array from AsyncStorage.
 * @returns {Promise<string[]>} Array of favorited game name strings
 */
export async function loadFavorites() {
    try {
        const json = await AsyncStorage.getItem(KEYS.FAVORITES);
        return json ? JSON.parse(json) : [];
    } catch (error) {
        console.error('[AsyncStorage] Failed to load favorites:', error);
        return [];
    }
}

// ── User Preferences ────────────────────────────────────────

/**
 * Saves user preferences object to AsyncStorage.
 * @param {object} prefs
 */
export async function saveUserPrefs(prefs) {
    try {
        await AsyncStorage.setItem(KEYS.USER_PREFS, JSON.stringify(prefs));
    } catch (error) {
        console.error('[AsyncStorage] Failed to save user prefs:', error);
    }
}

/**
 * Loads user preferences from AsyncStorage.
 * @returns {Promise<object>}
 */
export async function loadUserPrefs() {
    try {
        const json = await AsyncStorage.getItem(KEYS.USER_PREFS);
        return json ? JSON.parse(json) : {};
    } catch (error) {
        console.error('[AsyncStorage] Failed to load user prefs:', error);
        return {};
    }
}
