import { createSlice } from "@reduxjs/toolkit";

const MylogSlice=createSlice({
    name:"mylog",
    initialState:{data:null},
    reducers:{
        setMycalllog:(state,{payload})=>{
            state.data=payload.data;
        }
    }
})
export const { setMycalllog } = MylogSlice.actions;
export default MylogSlice.reducer;