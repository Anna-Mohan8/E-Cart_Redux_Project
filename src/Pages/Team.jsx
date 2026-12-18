import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import { removeFromTeam } from '../Redux/Slices/teamSlice'

function Team() {
  const userTeam = useSelector(state => state.teamReducer)
  const dispatch = useDispatch()

  return (
    <>
      <Header />

      <div className="container my-4">
        <h2 className="fw-bold text-primary mb-4">My Team</h2>

        {userTeam.length > 0 ? (
          <div className="row g-4">
            {userTeam.map(item => (
              <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div className="card h-100 shadow-sm">

                  <div className="card-body text-center d-flex flex-column justify-content-between">

                    <div>
                      <h5 className="card-title fw-bold">
                        {item.firstName} {item.lastName}
                      </h5>

                      <p className="card-text text-3">
                        {item.company?.department || "General"}
                      </p>
                    </div>

                    <div className="d-grid gap-2 mt-3">

                      <Link
                        to={`/view/${item.id}`}
                        className="btn-solid btn-primary btn-sm text-decoration-none"
                      >
                        View More
                      </Link>

                      <button
                        onClick={() => dispatch(removeFromTeam(item.id))}
                        className="btn-solid btn-danger btn-sm"
                      >
                        Remove
                      </button>

                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <h4 className="fw-bold mb-3">Your Team is empty</h4>

            <Link
              to="/"
              className="btn btn-outline-primary text-decoration-none"
            >
              Back to Candidates
            </Link>
          </div>
        )}
      </div>
    </>
  )
}

export default Team