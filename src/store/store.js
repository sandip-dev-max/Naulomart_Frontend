import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import adminReducer from "./adminSlice";

const store = configureStore({
  reducer: {
    auth: authSlice,
    admin: adminReducer,
  },
});

export default store;
