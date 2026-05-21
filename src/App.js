import "./App.css";
import SignUp from "./Pages/SignUp/SignUp";
import SignIn from "./Pages/SignIn/SingIn";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserProfile from "./Pages/UserProfile/UserProfile";
import PopUpBox from "./Component/PopUpBox/PopUpBox";
import AddExpenseForm from "./Component/AddExpensesForm/AddExpenseForm";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/" element={<SignIn />} />
          <Route path="/UserProfile" element={<UserProfile />} />
          <Route path="/AddExpenseForm" element={<AddExpenseForm />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
