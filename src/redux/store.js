import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice"
// import { AddItem } from "./cartSlice";

export const store=configureStore({
    reducer:{
        cart:cartReducer
    }
})