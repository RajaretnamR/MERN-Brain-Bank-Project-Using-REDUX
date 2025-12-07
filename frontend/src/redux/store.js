import { configureStore } from '@reduxjs/toolkit'
import thoughtReducer from './slices/thoughtSlice';

export const store = configureStore({
  reducer: {
    thoughts: thoughtReducer,
  },
})