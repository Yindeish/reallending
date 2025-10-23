'use client'

import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { IAuthSlice } from "../types/auth";


const initialState: IAuthSlice = {
   signedIn: false,
   user: null,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAuthState: <K extends keyof IAuthSlice>(state: IAuthSlice, action: PayloadAction<{ key: K, value: IAuthSlice[K] }>) => {
            const { key, value } = action.payload;
            state[key] = value;
        },
       
    }
})

export const {
    setAuthState,
} = authSlice.actions;

export default authSlice.reducer;