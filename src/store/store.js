import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice";
import filtersReducer from "./filtersSlice";
import favoritesReducer from "./favoritesSlice";

const store = configureStore({
    reducer: {
        theme: themeReducer,
        filters: filtersReducer,
        favorites: favoritesReducer,
    },
});

export default store;
