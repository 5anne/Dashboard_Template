import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DateRangeState {
    id: string;
    name: string;
    endDate: string | null;
    startDate: string | null;
}

const initialState: DateRangeState = {
    id: "",
    name: "",
    endDate: null,
    startDate: null,
};

const dateRangeSlice = createSlice({
    name: "dateRange",
    initialState,
    reducers: {
        setDateRange: (
            state,
            action: PayloadAction<{ startDate: string; endDate: string }>
        ) => {
            state.startDate = action.payload.startDate;
            state.endDate = action.payload.endDate;
        },
        setBranch: (
            state,
            action: PayloadAction<{ id: string; name: string }>
        ) => {
            state.id = action.payload.id;
            state.name = action.payload.name;
        },
        clearDateRange: (state) => {
            state.startDate = null;
            state.endDate = null;
        },
    },
});

export const { setDateRange, setBranch, clearDateRange } = dateRangeSlice.actions;
export default dateRangeSlice.reducer;