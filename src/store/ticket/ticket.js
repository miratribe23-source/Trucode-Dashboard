import { createSlice } from "@reduxjs/toolkit";

const ticketSlice = createSlice({
    name: "ticket",
    initialState: { data: null },

    reducers: {
        setTicket: (state, { payload }) => {
            state.data = payload.data;
        }
    }
});

export const { setTicket } = ticketSlice.actions;
export default ticketSlice.reducer;

