import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
    name: "filters",
    initialState: {
        search: "",
        region: "All",
        minPopulation: "",
    },
    reducers: {
        setSearch(state, action) {
            state.search = action.payload;
        },
        setRegion(state, action) {
            state.region = action.payload;
        },
        setMinPopulation(state, action) {
            state.minPopulation = action.payload;
        },
        resetFilters(state) {
            state.search = "";
            state.region = "All";
            state.minPopulation = "";
        },
    },
});

export const { setSearch, setRegion, setMinPopulation, resetFilters } = filtersSlice.actions;

export function selectSearch(state) {
    return state.filters.search;
}

export function selectRegion(state) {
    return state.filters.region;
}

export function selectMinPopulation(state) {
    return state.filters.minPopulation;
}

export default filtersSlice.reducer;
