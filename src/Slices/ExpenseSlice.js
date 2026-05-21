import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";

const ExpenseAdapter = createEntityAdapter({
  selectId: (ele) => ele.ExpenseId,
});

const ExpenseSlice = createSlice({
  name: "expense",
  initialState: ExpenseAdapter.getInitialState(),
  reducers: {
    AddExpense: (state, action) => {
      ExpenseAdapter.addOne(state, action.payload);
    },
    UpdateExpense: (state, action) => {
      ExpenseAdapter.updateOne(state, action.payload);
    },
    RemoveExpense: (state, action) => {
      ExpenseAdapter.removeOne(state, action.payload);
    },
  },
});

export const { AddExpense, UpdateExpense, RemoveExpense } =
  ExpenseSlice.actions;
export const { selectAll: selectAllExpense, selectById: selectExpenseById } =
  ExpenseAdapter.getSelectors((store) => store.EspenseReducer);
export default ExpenseSlice.reducer;
