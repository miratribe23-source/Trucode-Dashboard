
import { createSlice } from "@reduxjs/toolkit";



const chargableSlice = createSlice({
    name: "maintenance",
    initialState: { data: null },
    reducers:({
        setChargableeData:(state,{payload})=>{
            console.log("Payload",payload.data);
            state.data=payload.data;
            console.log("Apla State ", state.data);
        }
    })
})
export const {setChargableeData}=chargableSlice.actions;
export default chargableSlice.reducer;