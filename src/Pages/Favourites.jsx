import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import { removeFromFavourites } from '../Redux/Slices/favouriteSlice'

function Favourites() {
  const userFavourites = useSelector(state => state.favouriteReducer)
  const dispatch = useDispatch()

  return (
    <>
      <Header />

      <div className="container my-4">
        <h2 className="fw-bold fg-primary mb-4">Reserved Candidates</h2>

        {userFavourites.length > 0 ? (
          <div className="row g-4">
            {userFavourites.map(item => (
              <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div className="card h-100 shadow-sm">

                  <div className="card-body text-center d-flex flex-column justify-content-between">

                    <div>
                      <h5 className="card-title fw-bold">
                        {item.firstName} {item.lastName}
                      </h5>

                      <p className="card-text fg-3">
                        {item.company?.department || "General"}
                      </p>
                    </div>

                    <div className="d-grid gap-2 mt-3">

                      <Link
                        to={`/view/${item.id}`}
                        className="btn-solid theme-primary btn-sm text-decoration-none"
                      >
                        View More
                      </Link>

                      <button
                        onClick={() => dispatch(removeFromFavourites(item.id))}
                        className="btn-solid theme-danger btn-sm"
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
            <h4 className="fw-bold mb-3">Field is empty</h4>

            <Link
              to="/"
              className="btn-solid theme-primary text-decoration-none"
            >
              Back to Employees
            </Link>
          </div>
        )}
      </div>
    </>
  )
}

export default Favourites