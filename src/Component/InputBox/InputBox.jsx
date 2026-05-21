import "./InputBox.css";
import React from "react";

export default function InputBox(props) {
  return (
    <div className="input-box-main-container">
      <p className="input-box-name">{props.InputBoxName}</p>
      <input
        ref={props.inputRef}
        type={props.type}
        placeholder={props.placeholder}
        className="input-box"
        defaultValue={props.defaultValue}
        required={props.tf ? false : true}
      />
    </div>
  );
}
