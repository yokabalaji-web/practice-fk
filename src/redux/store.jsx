import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./ProductSlice";

const store = configureStore({
  reducer: {
    devTools: true,
    products: productReducer,
  },
});

export default store;
