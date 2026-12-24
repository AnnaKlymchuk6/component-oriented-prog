import { createSlice } from "@reduxjs/toolkit";

const chartSlice = createSlice({
    name: "chart",
    initialState: {
        type: "bar",
    },
    reducers: {
        setChartType(state, action) {
            state.type = action.payload;
        },
    },
});

export const { setChartType } = chartSlice.actions;

export function selectChartType(state) {
    return state.chart.type;
}

export default chartSlice.reducer;
