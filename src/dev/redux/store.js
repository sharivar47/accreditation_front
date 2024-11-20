import { configureStore } from "@reduxjs/toolkit";
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import { combineReducers } from "redux";
import { setToken, userInfoSlice } from "./userInfoSlice";
const persistConfig = {
  key: 'root',
  storage,
  whitelist: [ 'userInfoState']
}
const rootReducer = combineReducers({
  [userInfoSlice.name]: userInfoSlice.reducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = configureStore({
 reducer: persistedReducer,
});
export const persistor = persistStore(store)
export class Repo {
  static state(){
    return store.getState();
  }
  static token() {
    return this.state().userInfoState.token;
  }
  static logout() {
    store.dispatch(setToken(""));
    window.location.reload();
  }
}