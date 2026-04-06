import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";

interface UserState {
  user: any;
  token: string | null;
  user_type: string | null;
}

const initialState: UserState = {
  user: null,
  token: null,
  user_type: null,
};

const userPersistConfig = {
  key: "user",
  storage: AsyncStorage,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addUser: (
      state,
      action: PayloadAction<{ user: any; token: string; user_type?: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.user_type = action.payload.user_type || null;
    },
    removeUser: (state) => {
      state.user = null;
      state.token = null;
      state.user_type = null;
    },
  },
});

export const { addUser, removeUser } = userSlice.actions;
export default persistReducer(userPersistConfig, userSlice.reducer);
