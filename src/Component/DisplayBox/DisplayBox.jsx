import React, { useState, useEffect, useRef } from "react";
import "./DisplayBox.css";
import UpdateExpensesForm from "../UpdateExpensesForm/UpdateExpensesForm";
import { useDispatch } from "react-redux";
import { RemoveExpense } from "../../Slices/ExpenseSlice";
import { CiMenuKebab } from "react-icons/ci";

export default function DisplayBox(props) {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [editBoxOpen, setEditBoxOpen] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [popupRef]);

  return (
    <div>
      {" "}
      <div className="display_box_main_container">
        <h3 className="display_box_1">{props.category}</h3>
        <h3 className="display_box_1">{`${props.amount}  Rs`} </h3>
        <h3 className="display_box_1">{props.date}</h3>
        <h3 className="display_box_2">{props.description}</h3>
        <div className="dot_box">
          <CiMenuKebab
            style={{ color: "white", cursor: "pointer" }}
            onClick={() => {
              setIsOpen(true);
            }}
          />
        </div>
        {isOpen && (
          <div
            ref={popupRef}
            style={{
              display: "flex",
              position: "absolute",
              right: "-10px",
              top: "-15px",
            }}
          >
            <div className="edit_delete_main_container">
              <p
                className="eORd"
                onClick={() => {
                  setEditBoxOpen(true);
                }}
              >
                Edit
              </p>
              <p
                style={{ color: "red" }}
                className="eORd"
                onClick={() => {
                  dispatch(RemoveExpense(props.expenseId));
                }}
              >
                Delete
              </p>
            </div>
          </div>
        )}
      </div>
      {editBoxOpen && (
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: "-0px",
            top: "0px",
          }}
        >
          <UpdateExpensesForm
            expenseId={props.expenseId}
            SetFals={setEditBoxOpen}
            category={props.category}
            amount={props.amount}
            date={props.date}
            description={props.description}
          />
        </div>
      )}
    </div>
  );
}
