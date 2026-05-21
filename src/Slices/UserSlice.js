import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";

const userAdapter = createEntityAdapter({
  selectId: (ele) => ele.UserId,
});

const UserSlice = createSlice({
  name: "user",
  initialState: userAdapter.getInitialState({ currentUserId: null }),
  reducers: {
    addUser: (state, action) => {
      userAdapter.addOne(state, action.payload);
      state.currentUserId = action.payload.UserId;
    },
    signInUser: (state, action) => {
      state.currentUserId = action.payload.UserId;
    },
    updateUser: (state, action) => {
      userAdapter.updateOne(state, action.payload);
    },
  },
});
export const { addUser, signInUser, updateUser } = UserSlice.actions;
export const { selectAll: selectAllUser, selectById: selectUserById } =
  userAdapter.getSelectors((store) => store.userReducer);

export default UserSlice.reducer;
