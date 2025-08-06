import { createSlice } from "@reduxjs/toolkit";

const amcServiceTicketSlice = createSlice({
    name: "callLogs",
    initialState: { data: null },

    reducers: {
        setTicketData: (state, { payload }) => {
            state.data = payload.data;
        }
    }
});

export const { setTicketData } = amcServiceTicketSlice.actions;
 
export default amcServiceTicketSlice.reducer;

