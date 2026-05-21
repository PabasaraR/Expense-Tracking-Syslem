import { useDispatch, useSelector } from "react-redux";
import InputBox from "../../Component/InputBox/InputBox";
import "./SignUp.css";
import React, { useRef } from "react";
import image1 from "../../aset/image1.jpg";
import { addUser, selectAllUser } from "../../Slices/UserSlice";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const UserName = useRef("");
  const UserEmail = useRef("");
  const UserPassword = useRef("");
  const UserReEnterPassword = useRef("");

  const users = useSelector(selectAllUser);
  const users1 = useSelector((store) => store.userReducer);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  console.log(users);
  console.log(users1);

  const userSignUp = () => {
    if (UserPassword.current.value === UserReEnterPassword.current.value) {
      if (UserPassword.current.value.length >= 8) {
        const user = {
          UserId: uuidv4(),
          Name: UserName.current.value,
          Email: UserEmail.current.value,
          Password: UserPassword.current.value,
          Income: 0,
          PercentageForExpenses: 0,
        };
        dispatch(addUser(user));
        navigate("/UserProfile");
      } else {
        alert("Passwords length is to low");
      }
    } else {
      alert("Passwords don't match. Please try again.");
    }
  };

  return (
    <div className="signUp-main-container">
      <div className="signUp-center-container">
        <div className="singUp-left-part">
          <h1 className="SignUp-head">BudgetMate</h1>
          <div className="signUp-form">
            <InputBox
              type="text"
              placeholder="Enter Name"
              InputBoxName="Name"
              inputRef={UserName}
            />
            <InputBox
              type="email"
              placeholder="Enter Email"
              InputBoxName="Email"
              inputRef={UserEmail}
            />
            <InputBox
              type="password"
              placeholder="Enter Password"
              InputBoxName="Password"
              autocomplete="new-password"
              inputRef={UserPassword}
            />
            <InputBox
              type="password"
              placeholder="Re-Enter Password"
              InputBoxName="Re-enter Password"
              autocomplete="new-password"
              inputRef={UserReEnterPassword}
            />
          </div>

          <div>
            <button
              className="SignUpbutton"
              type="submit"
              onClick={() => {
                userSignUp();
              }}
            >
              Sigg Up
            </button>
          </div>
        </div>
        <div className="singUp-left-part">
          <img src={image1} alt="image1" className="SignUp-image" />
        </div>
      </div>
    </div>
  );
}
