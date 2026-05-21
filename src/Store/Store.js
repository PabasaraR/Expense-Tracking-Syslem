import { configureStore } from "@reduxjs/toolkit";
import UserSlice from "../Slices/UserSlice";
import ExpenseSlice from "../Slices/ExpenseSlice";
const store = configureStore({
  reducer: { userReducer: UserSlice, EspenseReducer: ExpenseSlice },
});

export default store;
