import { configureStore, createSlice } from "@reduxjs/toolkit";

const favouritesSlice = createSlice({
  name: "favourites",
  initialState: [] as string[],
  reducers: {
    toggleFavourite: (state, action: { payload: string }) => {
      const i = state.indexOf(action.payload);
      if (i >= 0) state.splice(i, 1); else state.push(action.payload);
    },
  },
});

const counterSlice = createSlice({
  name: "counter",
  initialState: 0,
  reducers: {
    increment: (s) => s + 1,
    decrement: (s) => s - 1,
    reset: () => 0,
  },
});

export const { toggleFavourite } = favouritesSlice.actions;
export const { increment, decrement, reset } = counterSlice.actions;
export const store = configureStore({ reducer: { favourites: favouritesSlice.reducer, counter: counterSlice.reducer } });
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
