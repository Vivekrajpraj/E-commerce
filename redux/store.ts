import AsyncStorage from "@react-native-async-storage/async-storage"; // Use AsyncStorage for React Native
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import resetSlice from "./slices/logoutSlice";
import userSlice from "./slices/userSlice";

const persistConfig = {
  key: "root",
  storage: AsyncStorage, // Use AsyncStorage
};

const appReducer = combineReducers({
  user: userSlice,
  reset: resetSlice,
});

const rootReducer = (state: any, action: any) => {
  if (action.type === "reset/resetStore") {
    state = undefined;
  }
  return appReducer(state, action);
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
export { store };
export type RootState = ReturnType<typeof rootReducer>;