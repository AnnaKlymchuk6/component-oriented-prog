import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice";
import filtersReducer from "./filtersSlice";
import favoritesReducer from "./favoritesSlice";
import countriesReducer from "./countriesSlice";

const store = configureStore({
    reducer: {
        theme: themeReducer,
        filters: filtersReducer,
        favorites: favoritesReducer,
        countries: countriesReducer,
    },
});

export default store;
