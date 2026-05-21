import React, { useRef } from "react";
import "./AddExpenseForm.css";
import InputBox from "../InputBox/InputBox";
import { v4 as uuidv4 } from "uuid";
import { useDispatch, useSelector } from "react-redux";
import { AddExpense, selectAllExpense } from "../../Slices/ExpenseSlice";
import { RiCloseLargeFill } from "react-icons/ri";

export default function AddExpenseForm(props) {
  const users = useSelector((store) => store.userReducer);
  const allExpenses = useSelector(selectAllExpense);
  const dispatch = useDispatch();
  const category = useRef(null);
  const date = useRef(null);
  const amount = useRef(null);
  const description = useRef(null);

  const ExpenseAdd = () => {
    if (
      category.current.value !== null &&
      date.current.value !== null &&
      amount.current.value !== null &&
      description.current.value !== null
    ) {
      const Expense = {
        UserId: users.currentUserId,
        ExpenseId: uuidv4(),
        Category: category.current.value,
        Date: date.current.value,
        Amount: amount.current.value,
        Description: description.current.value,
      };
      dispatch(AddExpense(Expense));
      console.log(allExpenses);
      props.SetFals(false);
    } else {
      alert("plese fill all flead");
    }
  };
  return (
    <div className="add-expense-form-main-Container">
      <div className="add-expense-form-center-Container">
        <RiCloseLargeFill
          className="closeButton"
          onClick={() => {
            props.SetFals(false);
          }}
        />
        <h1> Add Expense</h1>{" "}
        <InputBox
          type="text"
          placeholder="Enter Category"
          InputBoxName="Category"
          inputRef={category}
        />
        <InputBox
          type="number"
          placeholder="Enter Amount"
          InputBoxName="Amount"
          inputRef={amount}
        />
        <InputBox
          type="date"
          placeholder="yyyy-mm-dd"
          InputBoxName="Date"
          inputRef={date}
        />
        <div className="textarea-main-container">
          <p className="textarea-name">Description</p>
          <textarea
            ref={description}
            type="text"
            placeholder="description"
            className="textarea"
          />
        </div>
        <button
          className="Expense_add-button"
          onClick={() => {
            ExpenseAdd();
          }}
        >
          Add
        </button>
      </div>
    </div>
  );
}
