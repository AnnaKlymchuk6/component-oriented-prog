import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
    name: "theme",
    initialState: {
        isDark: false,
    },
    reducers: {
        toggleTheme(state) {
            state.isDark = !state.isDark;
        },
    },
});

export const { toggleTheme } = themeSlice.actions;

export function selectIsDark(state) {
    return state.theme.isDark;
}

export default themeSlice.reducer;
