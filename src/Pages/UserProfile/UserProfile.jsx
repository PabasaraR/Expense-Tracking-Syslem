import React, { useRef, useState } from "react";
import "./UserProfile.css";
import image2 from "../../aset/image2.png";
import { useDispatch, useSelector } from "react-redux";
import { selectUserById, updateUser } from "../../Slices/UserSlice";
import PopUpBox from "../../Component/PopUpBox/PopUpBox";
import AddExpenseForm from "../../Component/AddExpensesForm/AddExpenseForm";
import { selectAllExpense } from "../../Slices/ExpenseSlice";
import DisplayBox from "../../Component/DisplayBox/DisplayBox";
import FilterBox from "../../Component/FilterBox/FilterBox";
import image1 from "../../aset/image1.jpg";

export default function UserProfile() {
  const [openAddExpenseForm, setOpenAddExpenseForm] = useState(false);
  const [openExpenseFilter, setOpenExpenseFilter] = useState(false);
  const users = useSelector((store) => store.userReducer);
  const dispatch = useDispatch();
  const allExpense = useSelector(selectAllExpense);
  const totalExpenseAmount = useRef(0);

  const [filterStartDate, setFilterStartDate] = useState("");
  const [filterEndtDate, setFilterEndtDate] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const currentUser = useSelector((store) =>
    selectUserById(store, users.currentUserId)
  );

  const filterClear = () => {
    setFilterStartDate("");
    setFilterEndtDate("");
    setFilterCategory("");
  };
  return (
    <div>
      <div className="header_part">
        <div className="text-shadow">BudgetMate</div>
      </div>
      <img src={image1} alt="image1" className="bgImage" />
      <PopUpBox CurrentUser={currentUser} />
      <div className="User-Profile-Main-Container">
        <div className="User-Profile-Center-Container">
          <div className="User-Profile-Left-Part">
            <img src={image2} alt="image2" className="ProfilImage" />
            <div className="displayFlex">
              <h2>Name : </h2>
              <h3>{currentUser.Name}</h3>
            </div>
            <div className="displayFlex">
              <h2>Email : </h2>
              <h3>{currentUser.Email}</h3>
            </div>
            <div className="displayFlex">
              <h2>Monthly Income : </h2>
              <h3>{currentUser.Income}</h3>
            </div>
            <div className="displayFlex">
              <h2>Percentage of Monthly Expenses : </h2>
              <h3>{currentUser.PercentageForExpenses}</h3>
            </div>
            <div className="displayFlex">
              <h2>Current expenses : </h2>
              <h3>{totalExpenseAmount.current.value}</h3>
            </div>
            <div className="buttonPart">
              {" "}
              <div>
                <button className="User_Profile_Button">
                  Change User Details
                </button>
              </div>
              <div>
                <button
                  onClick={() => {
                    setOpenAddExpenseForm(true);
                  }}
                  className="User_Profile_Button"
                >
                  Add Expense
                </button>
              </div>
              <div>
                <button
                  className="User_Profile_Button"
                  onClick={() => {
                    setOpenExpenseFilter(true);
                  }}
                >
                  Expense Filter
                </button>
              </div>
            </div>
          </div>
          <div className="User-Profile-Right-Part">
            <div className="table">
              <div className="user_Profil_Table_Header">
                <h2 className="user_Profil_Table_Header_1">Category</h2>
                <h2 className="user_Profil_Table_Header_1">Amount</h2>
                <h2 className="user_Profil_Table_Header_1">Date</h2>
                <h2 className="user_Profil_Table_Header_2">Description</h2>
              </div>
              <div className="scrollable-box">
                {
                  ((totalExpenseAmount.current = 0),
                  allExpense.map((expense) => {
                    if (expense.UserId === users.currentUserId) {
                      // Convert dates to comparable format (timestamp)
                      const expenseDate = new Date(expense.Date).getTime();
                      const startDate = filterStartDate
                        ? new Date(filterStartDate).getTime()
                        : null;
                      const endDate = filterEndtDate
                        ? new Date(filterEndtDate).getTime()
                        : null;

                      const isWithinDateRange =
                        (startDate === null || startDate <= expenseDate) &&
                        (endDate === null || endDate >= expenseDate);

                      const isCategoryMatch =
                        filterCategory === "" ||
                        filterCategory === null ||
                        filterCategory === expense.Category;

                      if (isCategoryMatch && isWithinDateRange) {
                        totalExpenseAmount.current =
                          totalExpenseAmount.current + Number(expense.Amount);
                        console.log(expense.Amount);
                        console.log(totalExpenseAmount.current);
                        return (
                          <DisplayBox
                            key={expense.ExpenseId}
                            expenseId={expense.ExpenseId}
                            category={expense.Category}
                            amount={expense.Amount}
                            date={expense.Date}
                            description={expense.Description}
                          />
                        );
                      }
                    }
                    return null;
                  }))
                }
              </div>
            </div>

            <div className="amountPart">
              <h2>{`Total Expense : ${totalExpenseAmount.current} Rs`}</h2>
              <button
                className="User_Profile_Button"
                onClick={filterClear}
                style={{
                  display:
                    filterStartDate || filterEndtDate || filterCategory
                      ? "block"
                      : "none",
                }}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="aaa">
        {openAddExpenseForm ? (
          <AddExpenseForm SetFals={setOpenAddExpenseForm} />
        ) : (
          ""
        )}
        {openExpenseFilter ? (
          <FilterBox
            filterCategory={setFilterCategory}
            filterStartDate={setFilterStartDate}
            filterEndDate={setFilterEndtDate}
            setClose={setOpenExpenseFilter}
            filterCategoryVal={filterCategory}
            filterStartDateVal={filterStartDate}
            filterEndDateVal={filterEndtDate}
          />
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
