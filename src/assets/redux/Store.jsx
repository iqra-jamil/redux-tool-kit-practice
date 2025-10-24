import { configureStore } from '@reduxjs/toolkit'

import counterReducer from '../Features/Counter/CounterSlice.jsx'
export const store = configureStore({
  reducer: {
       counter: counterReducer,
  },
})

//4 steps to follow
// create store
// wrap app component in main.jsx or index.jsx into a provider 
// Slice create krna h 
// registar reducer in store