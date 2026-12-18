import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-regular-svg-icons'
import { faUsers, faPeopleGroup } from '@fortawesome/free-solid-svg-icons'
import { searchEmployee } from '../Redux/Slices/employeeSlice'

function Header({ insideEmployees }) {
  const userFavourites = useSelector(state => state.favouriteReducer)
  const userTeam = useSelector(state => state.teamReducer)
  const dispatch = useDispatch()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar navbar-expand-lg bg-primary sticky-top shadow-sm">
      <div className="container">

        <Link to="/" className="navbar-brand text-white text-decoration-none fw-bold fs-4">
          <FontAwesomeIcon icon={faUsers} className="me-2" />
          Nexora
        </Link>

        <button
          type="button"
          className="navbar-toggler"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`${menuOpen ? 'd-flex' : 'd-none'} d-lg-flex gap-3`}>

          <div className="navbar-nav align-items-lg-center gap-3">

            {insideEmployees && (
              <input
                type="text"
                className="form-control"
                placeholder="Search Candidates"
                onChange={e => dispatch(searchEmployee(e.target.value))}
              />
            )}

            <Link to="/favourites" className="nav-link text-white fw-bold d-flex align-items-center gap-2 text-nowrap">
              <FontAwesomeIcon icon={faHeart} className="text-danger" />
              <span>Reserve</span>
              <span className="badge rounded-pill bg-secondary">{userFavourites?.length}</span>
            </Link>

            <Link to="/team" className="nav-link text-white fw-bold d-flex align-items-center gap-2 text-nowrap">
              <FontAwesomeIcon icon={faPeopleGroup} className="text-info" />
              <span>My Team</span>
              <span className="badge rounded-pill bg-secondary">{userTeam?.length}</span>
            </Link>

          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header