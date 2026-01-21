import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import Cookies from "js-cookie";

interface AuthState {
    role: string;
    token: string | null;
    isSidebarOpen: boolean;
}

const initialState: AuthState = {
    role: "",
    token: null,
    isSidebarOpen: false,
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUserToken: (state, action) => {
            state.token = action.payload.accessToken;
            state.role = action.payload.role;
        },
        setIsSidebarOpen: (state, action) => {
            state.isSidebarOpen = action.payload;
        },
        logout: (state) => {
            state.token = null;
            Cookies.remove("token");
        }
    }
});

export const { setUserToken, setIsSidebarOpen, logout } = authSlice.actions;
export const useAuth = (state: RootState) => state.auth;
export default authSlice.reducer;