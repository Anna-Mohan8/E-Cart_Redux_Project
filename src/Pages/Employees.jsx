import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import Header from '../Components/Header'
import { getAllEmployees, searchEmployee } from '../Redux/Slices/employeeSlice'
import { addToFavourites } from '../Redux/Slices/favouriteSlice'
import { addToTeam } from '../Redux/Slices/teamSlice'

function Employees() {
  const { loading, allEmployees, fetched, error } = useSelector(state => state.employeeReducer)
  const userFavourites = useSelector(state => state.favouriteReducer)
  const userTeam = useSelector(state => state.teamReducer)
  const dispatch = useDispatch()

  useEffect(() => {
    if (!fetched) {
      dispatch(getAllEmployees())
    } else {
      dispatch(searchEmployee(""))
    }
  }, [fetched, dispatch])

  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  const handleAddToFavourites = (employee) => {
    const existingItem = userFavourites.find(item => item.id == employee.id)

    if (existingItem) {
      toast.error(`${employee.firstName} ${employee.lastName} is already in Favourites`)
    } else {
      dispatch(addToFavourites(employee))
      toast.success(`${employee.firstName} ${employee.lastName} added to Favourites`)
    }
  }

  const handleAddToTeam = (employee) => {
    const existingItem = userTeam.find(item => item.id == employee.id)

    if (existingItem) {
      toast.error(`${employee.firstName} ${employee.lastName} is already in My Team`)
    } else {
      dispatch(addToTeam(employee))
      toast.success(`${employee.firstName} ${employee.lastName} added to My Team`)
    }
  }

  return (
    <>
      <Header insideEmployees />

      <div className="container my-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-primary mb-0">Candidates</h2>

          <Link to="/add" className="btn btn-primary text-decoration-none">
            Register Candidate
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-5 fw-bold fs-4">
            Loading...
          </div>
        ) : error ? (
          <div className="text-center py-3">
            {error}
          </div>
        ) : (
          <div className="row g-4">
            {allEmployees?.length > 0 ? (
              allEmployees.map(employee => (
                <div key={employee.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <div className="card h-100 shadow-sm">
                    <div className="card-body text-center d-flex flex-column justify-content-between">
                      <div>
                        <h5 className="card-title fw-bold">
                          {employee.firstName} {employee.lastName}
                        </h5>

                        <p className="card-text">
                          {employee.company?.department || "General"}
                        </p>
                      </div>

                      <div className="d-grid gap-2 mt-3">
                        <button
                          onClick={() => handleAddToFavourites(employee)}
                          className="btn btn-outline-danger"
                        >
                          Reserve
                        </button>

                        <button
                          onClick={() => handleAddToTeam(employee)}
                          className="btn btn-outline-primary"
                        >
                          Add to My Team
                        </button>

                        <Link
                          to={`/view/${employee.id}`}
                          className="btn btn-primary btn-sm text-decoration-none"
                        >
                          View More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center fw-bold py-5 fs-5">
                No Candidates found
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}

export default Employees