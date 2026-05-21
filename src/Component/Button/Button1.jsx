import React from "react";
import "./Button1.css";

export default function Button1(props) {
  return (
    <div>
      <div
        style={{
          width: props.buttonWidth,
          height: props.buttonHeight,
          backgroundColor: props.buttonBG,
          fontSize: props.buttonFontSize,
          color: props.buttonTextColor,
        }}
        className="button1"
      >
        {props.buttonName}
      </div>
    </div>
  );
}
