import React, { useEffect, useRef, useState } from "react";
import "./PopUpBox.css";
import InputBox from "../InputBox/InputBox";
import { useDispatch } from "react-redux";
import { updateUser } from "../../Slices/UserSlice";

export default function PopUpBox(props) {
  const MonthlyIncom = useRef(null);
  const MonthlyExpensesPercentage = useRef(null);
  const dispatch = useDispatch();
  const [isDisplay, setIsDisplay] = useState(true);

  return (
    <div
      className="PopUpBoxMainContainer"
      style={{
        display:
          props.CurrentUser.Income !== 0 &&
          props.CurrentUser.PercentageForExpenses !== 0
            ? "none"
            : "flex",
      }}
    >
      <div className="PopUpBoxCenterContainer">
        <h1>Income and Expenditure</h1>
        <InputBox
          type="text"
          placeholder="Monthly Incom"
          InputBoxName="Incom"
          inputRef={MonthlyIncom}
        />
        <InputBox
          type="text"
          placeholder="Monthly Expenses Percentage  "
          InputBoxName="Percentage"
          inputRef={MonthlyExpensesPercentage}
        />
        <div>
          <button
            className="PopUpBoxButton"
            type="submit"
            onClick={() => {
              if (
                MonthlyIncom.current.value === null &&
                MonthlyExpensesPercentage.current.value === null
              ) {
                alert("plese fill all flead");
              } else {
                dispatch(
                  updateUser({
                    id: props.CurrentUser.UserId,
                    changes: {
                      Income: Number(MonthlyIncom.current.value),
                      PercentageForExpenses: Number(
                        MonthlyExpensesPercentage.current.value
                      ),
                    },
                  })
                );
              }
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
