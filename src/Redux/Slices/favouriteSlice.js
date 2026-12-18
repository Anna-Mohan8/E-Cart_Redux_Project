import { createSlice } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({
    name: "favourites",
    initialState: [],
    reducers: {
        addToFavourites: (state, action) => {
            const existingItem = state.find(item => item.id == action.payload.id)
            if (!existingItem) {
                state.push(action.payload)
            }
        },
        removeFromFavourites: (state, action) => {
            return state.filter(item => item.id != action.payload)
        }
    }
})

export const { addToFavourites, removeFromFavourites } = favouriteSlice.actions
export default favouriteSlice.reducer
