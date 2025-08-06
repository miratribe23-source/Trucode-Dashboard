import { createSlice } from "@reduxjs/toolkit";



const supportSlice = createSlice({
    name: 'supports',
    initialState: { data: null },
    reducers: ({
        setSupportData: (state, { payload }) => {
            console.log("welcome from store ",payload)
            state.data = payload.data
        }
    })
})

export const { setSupportData } = supportSlice.actions;
export default supportSlice.reducer; 