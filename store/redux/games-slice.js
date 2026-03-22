import { createSlice } from '@reduxjs/toolkit';

const gamesSlice = createSlice({
    name: 'games',
    initialState: {
        games: [],
    },
    reducers: {
        addGame: (state, action) => {
            state.games.push({
                text: action.payload.text,
                status: 'Backlog',
                id: Math.random().toString(),
                coverUrl: action.payload.coverUrl ?? null,
                igdbId: action.payload.igdbId ?? null,
            });
        },
        deleteGame: (state, action) => {
            state.games = state.games.filter((game) => game.id !== action.payload.id);
        },
        toggleStatus: (state, action) => {
            const game = state.games.find((g) => g.id === action.payload.id);
            if (game) {
                if (game.status === 'Backlog') game.status = 'Playing';
                else if (game.status === 'Playing') game.status = 'Completed';
                else game.status = 'Backlog';
            }
        },
        setStatus: (state, action) => {
            const game = state.games.find((g) => g.id === action.payload.id);
            if (game) {
                game.status = action.payload.status;
            }
        },
    },
});

export const { addGame, deleteGame, toggleStatus, setStatus } = gamesSlice.actions;
export default gamesSlice.reducer;
