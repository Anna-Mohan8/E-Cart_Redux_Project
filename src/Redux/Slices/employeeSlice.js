import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllEmployees = createAsyncThunk("employees/getAllEmployees", async () => {
    const result = await axios.get("https://dummyjson.com/users")
    return result.data.users
})
   
const savedEmployees = JSON.parse(localStorage.getItem("employees"))


const employeeSlice = createSlice({
    name: "employees",
    initialState: {
        loading: false,
        allEmployees: savedEmployees || [],
        dummyAllEmployees: savedEmployees ||[],
        fetched: savedEmployees? true:false,
        error: ""
    },
    reducers: {
        searchEmployee: (state, action) => {
            const query = action.payload.toLowerCase()
            state.allEmployees = state.dummyAllEmployees.filter(item =>
                `${item.firstName} ${item.lastName}`.toLowerCase().includes(query)
            )
        },
        addEmployee: (state, action) => {
            state.allEmployees.unshift(action.payload)
            state.dummyAllEmployees.unshift(action.payload)
            localStorage.setItem("employees", JSON.stringify(state.dummyAllEmployees))
        },
        editEmployee: (state, action) => {
            state.allEmployees = state.allEmployees.map(item =>
                item.id == action.payload.id ? action.payload : item
            )
            state.dummyAllEmployees = state.dummyAllEmployees.map(item =>
                item.id == action.payload.id ? action.payload : item
            )
             localStorage.setItem("employees", JSON.stringify(state.dummyAllEmployees))

        },
        deleteEmployee: (state, action) => {
    state.allEmployees = state.allEmployees.filter(item => item.id != action.payload)
    state.dummyAllEmployees = state.dummyAllEmployees.filter(item => item.id != action.payload)
    localStorage.setItem("employees", JSON.stringify(state.dummyAllEmployees))
}
    },
    extraReducers: (builder) => {
        builder.addCase(getAllEmployees.pending, (state) => {
            state.loading = true
           
            state.error = ""
        })
      builder.addCase(getAllEmployees.fulfilled, (state, action) => {
    state.loading = false

    if (state.dummyAllEmployees.length == 0) {
        state.dummyAllEmployees = action.payload
        state.allEmployees = action.payload
        localStorage.setItem("employees", JSON.stringify(action.payload))
    }

    state.fetched = true
    state.error = ""
})
        builder.addCase(getAllEmployees.rejected, (state) => {
            state.loading = false
            state.allEmployees = []
            state.dummyAllEmployees = []
            state.error = "API call failed"
        })
    }
})

export const { searchEmployee, addEmployee, editEmployee, deleteEmployee } = employeeSlice.actions
export default employeeSlice.reducer
