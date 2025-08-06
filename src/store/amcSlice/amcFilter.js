import { createSlice } from "@reduxjs/toolkit";
const amcFiler=createSlice({
    name:"amcStatusFilter",
    initialState:{
       amc_status:null,
    },
    reducers:{
        setAmcstatusForFilter:function(state,action){
            state.amc_status=action.payload;
            console.log("22222222222222222222===0",action.payload);
            
        },
        
         
    }
});
export const{
   setAmcstatusForFilter
}=amcFiler.actions;
export default  amcFiler.reducer