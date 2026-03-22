import { createContext, useReducer } from 'react';

export const FavoritesContext = createContext({
    ids: [],
    addFavorite: (id) => { },
    removeFavorite: (id) => { },
});

function favoritesReducer(state, action) {
    switch (action.type) {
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

    function addFavorite(id) {
        dispatch({ type: 'ADD', payload: { id: id } });
    }

    function removeFavorite(id) {
        dispatch({ type: 'REMOVE', payload: { id: id } });
    }

    const value = {
        ids: favoritesState,
        addFavorite: addFavorite,
        removeFavorite: removeFavorite,
    };

    return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export default FavoritesContextProvider;
