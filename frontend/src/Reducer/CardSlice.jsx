
import { createSlice } from "@reduxjs/toolkit";
// yaha hamara data aaye ga 
const initialState = {
  cards: []
}

export const CardSlice = createSlice({
  name: "card",
  initialState,
  reducers: { // ye jo reducer ke ander data hai vo sync hota hai asyns nhi hota hai 
    // yehe hamre action aayege jo hamre data ko change karege  
    lodecard: (state, action) => {
      // here we not coll api
      state.cards = action.payload
    }, // is code  ke pass hi takat hai jo haare data ko change ke sakya hai 
  }
})

export default CardSlice.reducer
export const { lodecard } = CardSlice.actions