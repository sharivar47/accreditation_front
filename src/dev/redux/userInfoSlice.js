import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userInfo: {},
  token: "",
};
export const userInfoSlice =  createSlice({
  name: "userInfoState",
  initialState,
  reducers: {
    setUserInfo: (state, action) => {
      state.userInfo = action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload
    },

  },
});
export const { setUserInfo, setToken } = userInfoSlice.actions;
export const selectUserInfo = (state) => state.userInfoState.userInfo;
export const selectToken = (state) => state.userInfoState.token;
