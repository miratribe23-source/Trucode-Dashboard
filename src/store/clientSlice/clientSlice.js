import { createSlice } from "@reduxjs/toolkit";

const clientSlice = createSlice({
    name: "clients",
    initialState: { data: null },

    reducers: {
        setClientData: (state, { payload }) => {
            state.data = payload;
        }
    }
});

export const { setClientData } = clientSlice.actions;
export default clientSlice.reducer;

// this slice holds the data of clients data only 