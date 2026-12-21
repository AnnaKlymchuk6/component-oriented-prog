import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
    name: "favorites",
    initialState: {
        codes: [],
    },
    reducers: {
        toggleFavorite(state, action) {
            const code = action.payload;
            const index = state.codes.indexOf(code);

            if (index === -1) {
                state.codes.push(code);
            } else {
                state.codes.splice(index, 1);
            }
        },
    },
});

export const { toggleFavorite } = favoritesSlice.actions;

export function selectFavoriteCodes(state) {
    return state.favorites.codes;
}

export default favoritesSlice.reducer;
