import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import '/bootstrap.min.css'
import App from './App.jsx'
import employeeStore from './Redux/EmployeeStore.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={employeeStore}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)
