import { createSlice } from "@reduxjs/toolkit";
// yaha hamara data aaye ga 
const initialState = {
    users : [],
}

export const UserSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
          // yehe hamre action aayege jo hamre data ko change karege  
          lodeuser:(state,action)=>{
              state.users = action.payload
          }, // is code  ke pass hi takat hai jo haare data ko change ke sakya hai yah hmm ko aise work karan hai kaise kabhi nhi kiya hai or is bat ka bhi dhyan swn hai ki koidikkat na ho
    }
})

export default UserSlice.reducer
export const {lodeuser} = UserSlice.actions