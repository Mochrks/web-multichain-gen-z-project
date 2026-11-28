import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./slices/uiSlice";
import showcaseReducer from "./slices/showcaseSlice";
import sessionReducer from "./slices/sessionSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    showcase: showcaseReducer,
    session: sessionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
