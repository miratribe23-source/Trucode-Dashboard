import { createSlice } from "@reduxjs/toolkit";



const productSlice = createSlice({
    name: 'products',
    initialState: { data: null },
    reducers: ({
        setProductsData: (state, { payload }) => {
            state.data = payload.data
        }
    })
})

export const { setProductsData } = productSlice.actions;
export default productSlice.reducer; 