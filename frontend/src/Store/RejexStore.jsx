import { configureStore } from "@reduxjs/toolkit";
import  UserSlice  from "../Reducer/UserSlice";
import  ProductSlice  from "../Reducer/ProductSlice";
import  CardSlice  from "../Reducer/CardSlice";

export const store = configureStore({
    reducer: {
        userReducer: UserSlice,
        productReducer: ProductSlice,
        cartReducer: CardSlice,
    }
})



// this is a reducer store