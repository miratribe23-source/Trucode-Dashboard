import { createSlice } from "@reduxjs/toolkit";

const preventiveSlice = createSlice({
    name: 'preventiveSlice',
    initialState: { data: null },
    reducers: {
        setPreventiveTicketData: (state, { payload }) => {
             // Sort the data based on the `created_at` field (assuming it's in ISO format or a comparable format)
      state.data = payload.data
      ? payload.data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)) // Sort by `created_at` in descending order
      : [];
        }
    }
});

export const { setPreventiveTicketData } = preventiveSlice.actions; // Export the correct action
export default preventiveSlice.reducer;
