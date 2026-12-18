import { Route, Routes } from 'react-router-dom'
import Employees from './Pages/Employees'
import View from './Pages/View'
import Favourites from './Pages/Favourites'
import Team from './Pages/Team'
import AddEmployee from './Pages/AddEmployee'
import Footer from './Components/Footer'
import { ToastContainer } from 'react-toastify'


function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <ToastContainer/>
      
        <Routes>
          <Route path="/" element={<Employees />} />
          <Route path="/view/:id" element={<View />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/team" element={<Team />} />
          <Route path="/add" element={<AddEmployee key="add" />} />
          <Route path="/edit/:id" element={<AddEmployee key="edit" />} />
        </Routes>
      
      <Footer />
    </div>
  )
}

export default App
