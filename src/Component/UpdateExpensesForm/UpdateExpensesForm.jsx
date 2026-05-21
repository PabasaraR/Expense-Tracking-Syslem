import React, { useRef } from "react";
import "./UpdateExpensesForm.css";
import InputBox from "../InputBox/InputBox";
import { v4 as uuidv4 } from "uuid";
import { useDispatch, useSelector } from "react-redux";
import {
  AddExpense,
  selectAllExpense,
  UpdateExpense,
} from "../../Slices/ExpenseSlice";
import { RiCloseLargeFill } from "react-icons/ri";

export default function UpdateExpensesForm(props) {
  const allExpense = useSelector(selectAllExpense);
  const users = useSelector((store) => store.userReducer);
  const dispatch = useDispatch();
  const category = useRef(null);
  const date = useRef(null);
  const amount = useRef(null);
  const description = useRef(null);
  console.log(props.expenseId);
  const ExpenseUpdate = () => {
    if (
      category.current.value !== null &&
      date.current.value !== null &&
      amount.current.value !== null &&
      description.current.value !== null
    ) {
      dispatch(
        UpdateExpense({
          id: props.expenseId,
          changes: {
            Category: category.current.value,
            Date: date.current.value,
            Amount: amount.current.value,
            Description: description.current.value,
          },
        })
      );

      props.SetFals(false);
    } else {
      alert("plese fill all flead");
    }
  };
  return (
    <div className="edit-expense-form-main-Container">
      <div className="edit-expense-form-center-Container">
        <RiCloseLargeFill
          className="closeButton"
          onClick={() => {
            props.SetFals(false);
          }}
        />
        <h1> Edit Expense</h1>{" "}
        <InputBox
          type="text"
          placeholder="Enter Category"
          defaultValue={props.category}
          InputBoxName="Category"
          inputRef={category}
        />
        <InputBox
          type="number"
          placeholder="Enter Amount"
          defaultValue={props.amount}
          InputBoxName="Amount"
          inputRef={amount}
        />
        <InputBox
          type="date"
          placeholder="yyyy-mm-dd"
          defaultValue={props.date}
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
            defaultValue={props.description}
          />
        </div>
        <button
          className="Expense_edit-button"
          onClick={() => {
            ExpenseUpdate();
          }}
        >
          Update
        </button>
      </div>
    </div>
  );
}
