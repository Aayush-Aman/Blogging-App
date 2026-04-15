import { configureStore } from "@reduxjs/toolkit";
import { api } from "../services/api";
import loginReducer from "./loginSlice";

export const store= configureStore({
    reducer:{
        [api.reducerPath]:api.reducer,
        login:loginReducer,
    },
    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware().concat(api.middleware),
    
});
//this is store.js 