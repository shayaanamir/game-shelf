import { createContext, useReducer, useEffect } from 'react';
import { saveFavorites, loadFavorites } from '../../services/asyncStorageService';

export const FavoritesContext = createContext({
    ids: [],
    addFavorite: (id) => { },
    removeFavorite: (id) => { },
});

function favoritesReducer(state, action) {
    switch (action.type) {
        case 'LOAD':
            return action.payload.ids;
        case 'ADD':
            return [...state, action.payload.id];
        case 'REMOVE':
            return state.filter((id) => id !== action.payload.id);
        default:
            return state;
    }
}

function FavoritesContextProvider({ children }) {
    const [favoritesState, dispatch] = useReducer(favoritesReducer, []);

    // Load persisted favorites from AsyncStorage on mount
    useEffect(() => {
        async function loadPersistedFavorites() {
            const ids = await loadFavorites();
            dispatch({ type: 'LOAD', payload: { ids } });
        }
        loadPersistedFavorites();
    }, []);

    function addFavorite(id) {
        const newState = [...favoritesState, id];
        dispatch({ type: 'ADD', payload: { id } });
        saveFavorites(newState); // Persist to AsyncStorage
    }

    function removeFavorite(id) {
        const newState = favoritesState.filter((fid) => fid !== id);
        dispatch({ type: 'REMOVE', payload: { id } });
        saveFavorites(newState); // Persist to AsyncStorage
    }

    const value = {
        ids: favoritesState,
        addFavorite,
        removeFavorite,
    };

    return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export default FavoritesContextProvider;
