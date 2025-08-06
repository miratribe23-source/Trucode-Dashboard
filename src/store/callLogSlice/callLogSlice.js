import { createSlice } from "@reduxjs/toolkit";

const callLogSlice = createSlice({
    name: "callLogs",
    initialState: { data: null },

    reducers: {
        setCallLogData: (state, { payload }) => {
            state.data = payload.data;
        }
    }
});

export const { setCallLogData } = callLogSlice.actions;
 
export default callLogSlice.reducer;

