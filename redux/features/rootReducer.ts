import { baseApi } from "../api/baseApi";
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "@/redux/features/authSlice";
import dateRangeReducer from "@/redux/features/dateRangeSlice";

const rootReducer = combineReducers({
    [baseApi.reducerPath]: baseApi.reducer,
    auth: authReducer,
    dateRange: dateRangeReducer,
});

export default rootReducer;
