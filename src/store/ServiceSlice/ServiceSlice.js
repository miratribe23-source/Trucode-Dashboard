
import { createSlice } from "@reduxjs/toolkit";



const serviceSlice = createSlice({
    name: "service",
    initialState: { data: null },
    reducers:({
        setServiceData:(state,{payload})=>{
            state.data=payload.data;
        }
    })
})
export const {setServiceData}=serviceSlice.actions;
export default serviceSlice.reducer;