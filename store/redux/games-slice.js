import { createSlice } from '@reduxjs/toolkit';

const gamesSlice = createSlice({
    name: 'games',
    initialState: {
        games: [],
    },
    reducers: {
        // Bulk-load games from SQLite into Redux on app start
        setGames: (state, action) => {
            state.games = action.payload;
        },
        addGame: (state, action) => {
            state.games.unshift({
                id: action.payload.id,
                text: action.payload.text,
                status: action.payload.status ?? 'Backlog',
                coverUrl: action.payload.coverUrl ?? null,
                igdbId: action.payload.igdbId ?? null,
                summary: action.payload.summary ?? null,
                rating: action.payload.rating ?? null,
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

export const { setGames, addGame, deleteGame, toggleStatus, setStatus } = gamesSlice.actions;
export default gamesSlice.reducer;
