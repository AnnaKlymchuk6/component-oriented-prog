import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice";
import filtersReducer from "./filtersSlice";
import favoritesReducer from "./favoritesSlice";
import countriesReducer from "./countriesSlice";
import chartReducer from "./chartSlice";

const store = configureStore({
    reducer: {
        theme: themeReducer,
        filters: filtersReducer,
        favorites: favoritesReducer,
        countries: countriesReducer,
        chart: chartReducer,
    },
});

export default store;
