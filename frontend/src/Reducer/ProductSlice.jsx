import { createSlice } from "@reduxjs/toolkit";
// yaha hamara data aaye ga 
const initialState = {
    products: [],
}

export const ProductSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        // yehe hamre action aayege jo hamre data ko change karege  
        lodeproduct: (state, action) => {
            state.products = action.payload
        }, // is code  ke pass hi takat hai jo haare data ko change ke sakya hai 
    }
})
export const { lodeproduct } = ProductSlice.actions
export default ProductSlice.reducer
