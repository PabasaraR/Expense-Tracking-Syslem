import "./InputBox2.css";
import React from "react";

export default function InputBox2(props) {
  return (
    <div className="input-box2-main-container">
      <p className="input-box2-name">{props.InputBoxName}</p>
      <input
        type={props.type}
        placeholder={props.placeholder}
        className="input-box2"
        onChange={(e) => {
          props.setValue(e.target.value);
        }}
      />
    </div>
  );
}
