import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const COUNTRIES_URL = "https://flagdex.net/api/v1/countries.json";

export const loadCountries = createAsyncThunk(
    "countries/load",
    async function () {
        const response = await fetch(COUNTRIES_URL);

        if (response.ok === false) {
            throw new Error("Could not load countries");
        }

        const result = await response.json();
        return result.countries;
    },
    {
        condition: function (unused, thunkAPI) {
            const status = thunkAPI.getState().countries.status;

            if (status === "loading" || status === "ready") {
                return false;
            }

            return true;
        },
    }
);

export const loadCountry = createAsyncThunk(
    "countries/loadOne",
    async function (code) {
        const response = await fetch(
            "https://flagdex.net/api/v1/country/" + code.toLowerCase() + ".json"
        );

        if (response.status === 404) {
            return {
                missing: true,
                country: null,
            };
        }

        if (response.ok === false) {
            throw new Error("Could not load country");
        }

        const country = await response.json();

        return {
            missing: false,
            country: country,
        };
    }
);

const countriesSlice = createSlice({
    name: "countries",
    initialState: {
        list: [],
        status: "idle",
        error: "",
        currentCode: "",
        current: null,
        currentLoading: true,
        currentError: "",
        currentMissing: false,
    },
    reducers: {},
    extraReducers: function (builder) {
        builder.addCase(loadCountries.pending, function (state) {
            state.status = "loading";
            state.error = "";
        });

        builder.addCase(loadCountries.fulfilled, function (state, action) {
            state.status = "ready";
            state.list = action.payload;
            state.error = "";
        });

        builder.addCase(loadCountries.rejected, function (state) {
            state.status = "error";
            state.error = "Could not load countries";
        });

        builder.addCase(loadCountry.pending, function (state, action) {
            state.currentCode = action.meta.arg.toLowerCase();
            state.current = null;
            state.currentLoading = true;
            state.currentError = "";
            state.currentMissing = false;
        });

        builder.addCase(loadCountry.fulfilled, function (state, action) {
            if (action.meta.arg.toLowerCase() !== state.currentCode) {
                return;
            }

            state.currentLoading = false;
            state.currentMissing = action.payload.missing;
            state.current = action.payload.country;
            state.currentError = "";
        });

        builder.addCase(loadCountry.rejected, function (state, action) {
            if (action.meta.arg.toLowerCase() !== state.currentCode) {
                return;
            }

            state.currentLoading = false;
            state.current = null;
            state.currentError = "Could not load country";
        });
    },
});

export function selectCountries(state) {
    return state.countries.list;
}

export function selectCountriesStatus(state) {
    return state.countries.status;
}

export function selectCountriesError(state) {
    return state.countries.error;
}

export function selectCurrentCountry(state) {
    return state.countries.current;
}

export function selectCurrentLoading(state) {
    return state.countries.currentLoading;
}

export function selectCurrentError(state) {
    return state.countries.currentError;
}

export function selectCurrentMissing(state) {
    return state.countries.currentMissing;
}

export default countriesSlice.reducer;
