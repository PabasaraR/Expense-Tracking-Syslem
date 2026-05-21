import InputBox from "../../Component/InputBox/InputBox";
import "./SignIn.css";
import React, { useRef } from "react";
import image1 from "../../aset/image1.jpg";
import { useDispatch, useSelector } from "react-redux";
import { selectAllUser, signInUser } from "../../Slices/UserSlice";
import { Link } from "react-router-dom";

export default function SignIn() {
  const oneUsers = useSelector((store) => store.userReducer);
  const dispatch = useDispatch();
  const users = useSelector(selectAllUser);
  const UserSignInEmail = useRef(null);
  const UserSignInPassword = useRef(null);

  console.log(oneUsers);

  const userSingIn = () => {
    for (let i = 0; i < users.length; i++) {
      console.log(users[i].Email);
      console.log(UserSignInEmail.current.value);
      if (users[i].Email === UserSignInEmail.current.value) {
        if (users[i].Password === UserSignInPassword.current.value) {
          const userId = {};
          dispatch(signInUser({ UserId: users[i].UserId }));
        } else {
          alert("password is invalid");
        }
      } else {
        alert("user name is invalid");
      }
    }
  };
  return (
    <div className="signIn-main-container">
      <div className="signIn-center-container">
        <div className="singIn-left-part">
          <h1 className="SignIn-head">BudgetMate</h1>
          <div className="signIn-form">
            <InputBox
              type="email"
              placeholder="Enter Email"
              InputBoxName="Email"
              inputRef={UserSignInEmail}
            />
            <InputBox
              type="password"
              placeholder="Enter Password"
              InputBoxName="Password"
              inputRef={UserSignInPassword}
            />
          </div>{" "}
          <button
            className="SignInbutton"
            type="submit"
            onClick={() => {
              userSingIn();
            }}
          >
            Sigg In
          </button>
        </div>
        <div className="singIn-left-part">
          <div className="seperate_part">
            <p>New User</p>
            <Link to="/SignUp">
              <gbutton className="page_Change_Button">Sing Up</gbutton>
            </Link>
          </div>

          <img src={image1} alt="image1" className="SignIn-image" />
        </div>
      </div>
    </div>
  );
}
