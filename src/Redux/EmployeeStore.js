import { configureStore } from "@reduxjs/toolkit";
import employeeSlice from './Slices/employeeSlice'
import favouriteSlice from './Slices/favouriteSlice'
import teamSlice from './Slices/teamSlice'

const employeeStore = configureStore({
    reducer: {
        employeeReducer: employeeSlice,
        favouriteReducer: favouriteSlice,
        teamReducer: teamSlice
    }
})

export default employeeStore
