import { configureStore } from '@reduxjs/toolkit';
import gamesReducer from './games-slice';

export const store = configureStore({
    reducer: {
        games: gamesReducer,
    },
});
