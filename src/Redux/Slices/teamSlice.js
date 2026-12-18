import { createSlice } from "@reduxjs/toolkit";

const teamSlice = createSlice({
    name: "team",
    initialState: [],
    reducers: {
        addToTeam: (state, action) => {
            const existingItem = state.find(item => item.id == action.payload.id)
            if (!existingItem) {
                state.push(action.payload)
            }
        },
        removeFromTeam: (state, action) => {
            return state.filter(item => item.id != action.payload)
        }
    }
})

export const { addToTeam, removeFromTeam } = teamSlice.actions
export default teamSlice.reducer
