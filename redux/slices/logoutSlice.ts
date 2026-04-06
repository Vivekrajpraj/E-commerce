import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ResetState {}

const initialState: ResetState = {};

const resetSlice = createSlice({
  name: "reset",
  initialState,
  reducers: {
    resetStore: (state: ResetState) => {
      // This will be handled in the rootReducer; no state changes here
    },
  },
});

export const { resetStore } = resetSlice.actions;
export default resetSlice.reducer;
