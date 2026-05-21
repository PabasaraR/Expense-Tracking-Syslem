import React from "react";
import "./FilterBox.css";

import { RiCloseLargeFill } from "react-icons/ri";
import InputBox2 from "./InputBox2/InputBox2";

export default function FilterBox(props) {
  return (
    <div className="filter_box_main_container">
      <div className="filter_box_center_container">
        <RiCloseLargeFill
          className="closeButton"
          onClick={() => {
            props.setClose(false);
          }}
        />
        <h1>Expense Filter</h1>
        <InputBox2
          type="text"
          placeholder="Enter Category"
          InputBoxName="Category"
          setValue={props.filterCategory}
        />
        <InputBox2
          type="date"
          placeholder="yyyy-mm-dd"
          InputBoxName="Start Date"
          setValue={props.filterStartDate}
        />
        <InputBox2
          type="date"
          placeholder="yyyy-mm-dd"
          InputBoxName="End Date"
          setValue={props.filterEndDate}
        />
        <button
          className="filter_button"
          onClick={() => {
            if (
              props.filterCategoryVal !== "" ||
              (props.filterStartDateVal !== "" && props.filterEndDateVal !== "")
            ) {
              props.setClose(false);
              console.log(props.filterEndDate.current);
            }
          }}
        >
          Filter
        </button>
      </div>
    </div>
  );
}
