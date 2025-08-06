
import { createSlice } from "@reduxjs/toolkit";



const maintenanceSlice = createSlice({
    name: "maintenance",
    initialState: { data: null },
    reducers:({
        setMaintenanceData:(state,{payload})=>{
            console.log("Payload",payload.data);
            state.data=payload.data;
            console.log("Apla State", state.data);
        }
    })
})
export const {setMaintenanceData}=maintenanceSlice.actions;
export default maintenanceSlice.reducer;