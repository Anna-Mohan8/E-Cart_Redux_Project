import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Header from '../Components/Header'
import { deleteEmployee, getAllEmployees } from '../Redux/Slices/employeeSlice'
import { removeFromFavourites } from '../Redux/Slices/favouriteSlice'
import { removeFromTeam } from '../Redux/Slices/teamSlice'

function View() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { allEmployees, fetched } = useSelector(state => state.employeeReducer)
  const employee = allEmployees.find(item => item.id == id)

  useEffect(() => {
    if (!fetched) {
      dispatch(getAllEmployees())
    }
  }, [fetched, dispatch])

  const handleDelete = () => {
    dispatch(deleteEmployee(employee.id))
    dispatch(removeFromFavourites(employee.id))
    dispatch(removeFromTeam(employee.id))
    navigate("/")
  }

  if (!employee) {
    return (
      <>
        <Header />
        <div className="container my-5 text-center">
          <h3 className="fw-bold">Candidate not found</h3>
          <Link to="/" className="btn btn-outline-primary mt-3 text-decoration-none">
            Back to Candidates
          </Link>
        </div>
      </>
    )
  }

  return (
    <>
      <Header />

      <div className="container my-4">

        <div className="mb-4">
          <Link to="/" className="btn btn-outline-secondary text-decoration-none">
            Back to Candidates
          </Link>
        </div>

        <div className="card shadow-sm border-0">
          <div className="card-body p-4">

            <h2 className="fw-bold text-primary">
              {employee.firstName} {employee.lastName}
            </h2>

            <p className="fs-3 mb-3">
              {employee.company?.department || "General"}
            </p>

            <hr />

           <div className="row">

  <div className="col-md-6">
    <p>Age: {employee.age || "N/A"}</p>
    <p>Email: {employee.email || "N/A"}</p>
    <p>Phone: {employee.phone || "N/A"}</p>

    {employee.qualification && (
      <p>Qualification: {employee.qualification}</p>
    )}

    {employee.gender && employee.gender !== "N/A" && (
      <p>Gender: {employee.gender}</p>
    )}
  </div>

  <div className="col-md-6">
    <p>Job Field: {employee.company?.department || "N/A"}</p>

    {employee.skills && (
      <p>Skills: {employee.skills}</p>
    )}

    {employee.experience && (
      <p>Experience: {employee.experience}</p>
    )}

    {employee.address?.address && employee.address.address !== "N/A" && (
      <p>
        Address: {[
          employee.address.address,
          employee.address.city,
          employee.address.state,
          employee.address.country
        ].filter(item => item).join(", ")}
      </p>
    )}
  </div>

</div>

            <hr />

            <div className="d-flex gap-3 mt-3">

              <Link
                to={`/edit/${employee.id}`}
                className="btn btn-success"
              >
                Edit
              </Link>

              <button
                onClick={handleDelete}
                className="btn-solid btn-danger"
              >
                Delete
              </button>

            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default View