import { createSlice } from "@reduxjs/toolkit";

const initialState={
    isLoggedin:false
}

export const loggedinslice=createSlice({
    name:'login',
    initialState,
    reducers:{
        login:(state)=>{
            state.isLoggedin=true;
        },
        Logout:(state)=>{
            state.isLoggedin=false;
        }

    }
});
export const {login,Logout} =loggedinslice.actions
export default loggedinslice.reducer