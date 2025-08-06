import { createSlice } from "@reduxjs/toolkit";


const clientLogstatusSlice = createSlice({
    name: "clientLogStatus",
    initialState: { data: null },

    reducers: {
        setClientLogStatusData: (state, { payload }) => {
            console.log("hello bhai welcome to the status store ,,,,",payload)
            state.data = payload.data;
        }
    }
});

export const { setClientLogStatusData } = clientLogstatusSlice.actions;
 
export default clientLogstatusSlice.reducer;

