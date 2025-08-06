import { createSlice } from "@reduxjs/toolkit";



const videoSlice = createSlice({
    name: 'videos',
    initialState: { data: null },
    reducers: ({
        setVideoData: (state, { payload }) => {
            state.data = payload.data
        }
    })
})

export const { setVideoData } = videoSlice.actions;
export default videoSlice.reducer; 