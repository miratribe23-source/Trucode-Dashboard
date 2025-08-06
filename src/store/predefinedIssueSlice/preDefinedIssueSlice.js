import { createSlice } from "@reduxjs/toolkit";



const preDefinedIssueSlice = createSlice({
    name: 'preDefinedIssues',
    initialState: { data: null },
    reducers: ({
        setPreDefinedData: (state, { payload }) => {
            state.data = payload.data
        }
    })
})

export const { setPreDefinedData } = preDefinedIssueSlice.actions;
export default preDefinedIssueSlice.reducer; 