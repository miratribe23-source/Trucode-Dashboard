import { createSlice } from "@reduxjs/toolkit";

const departmentSlice=createSlice({
    name:"department",
    initialState:{data:null},
    reducers:{
        setDepartmentData:(state,{payload})=>{
            state.data=payload;
        }
    }

})
export const {setDepartmentData}=departmentSlice.actions;
export default departmentSlice.reducer;