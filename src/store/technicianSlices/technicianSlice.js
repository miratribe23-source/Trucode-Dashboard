import { createSlice } from "@reduxjs/toolkit";



const technicianSlice = createSlice({
    name: 'technicians',
    initialState: { data: null },
    reducers: ({
        setTechniciansData: (state, { payload }) => {
            state.data = payload.data
        }
    })
})

export const { setTechniciansData } = technicianSlice.actions;
export default technicianSlice.reducer; 