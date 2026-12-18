import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Header from '../Components/Header'
import { addEmployee, editEmployee, getAllEmployees } from '../Redux/Slices/employeeSlice'

function AddEmployee() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { allEmployees, fetched } = useSelector(state => state.employeeReducer)
  const existingEmployee = allEmployees.find(item => item.id == id)

  const [firstName, setFirstName] = useState(null)
  const [lastName, setLastName] = useState(null)
  const [age, setAge] = useState(null)
  const [email, setEmail] = useState(null)
  const [phone, setPhone] = useState(null)
  const [department, setDepartment] = useState(null)
  const [qualification, setQualification] = useState(null)
  const [skills, setSkills] = useState(null)
  const [experience, setExperience] = useState(null)

  useEffect(() => {
    if (id && !fetched) {
      dispatch(getAllEmployees())
    }
  }, [id, fetched, dispatch])

  const firstNameValue = firstName !== null ? firstName : (existingEmployee?.firstName || "")
  const lastNameValue = lastName !== null ? lastName : (existingEmployee?.lastName || "")
  const ageValue = age !== null ? age : (existingEmployee?.age || "")
  const emailValue = email !== null ? email : (existingEmployee?.email || "")
  const phoneValue = phone !== null ? phone : (existingEmployee?.phone || "")
  const departmentValue = department !== null ? department : (existingEmployee?.company?.department || "")
  const qualificationValue = qualification !== null ? qualification : (existingEmployee?.qualification || "")
  const skillsValue = skills !== null ? skills : (existingEmployee?.skills || "")
  const experienceValue = experience !== null ? experience : (existingEmployee?.experience || "")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (id && existingEmployee) {
      const updatedEmployee = {
        ...existingEmployee,
        firstName: firstNameValue,
        lastName: lastNameValue,
        age: ageValue,
        email: emailValue,
        phone: phoneValue,
        qualification: qualificationValue,
        skills: skillsValue,
        experience: experienceValue,
        company: {
          ...existingEmployee.company,
          department: departmentValue
        }
      }
      dispatch(editEmployee(updatedEmployee))
      navigate(`/view/${id}`)
    } else {
      const newEmployee = {
        id: Date.now(),
        firstName: firstNameValue,
        lastName: lastNameValue,
        age: ageValue,
        email: emailValue,
        phone: phoneValue,
        gender: "N/A",
        qualification: qualificationValue,
        skills: skillsValue,
        experience: experienceValue,
        company: {
          department: departmentValue
        },
        address: {
          address: "N/A",
          city: "",
          state: "",
          country: ""
        }
      }
      dispatch(addEmployee(newEmployee))
      navigate("/")
    }
  }

  return (
    <>
      <Header />

      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">

            <div className="card shadow-sm border-0">
              <div className="card-body p-4">

                <h2 className="fw-bold text-primary mb-2">
                  {id ? "Edit Candidate" : "Register Candidate"}
                </h2>

                <p className="text-muted mb-4">
                  Enter candidate details below.
                </p>

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter first name"
                      value={firstNameValue}
                      onChange={e => setFirstName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter last name"
                      value={lastNameValue}
                      onChange={e => setLastName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Age</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Enter age"
                      value={ageValue}
                      onChange={e => setAge(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter email address"
                      value={emailValue}
                      onChange={e => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Phone</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter phone number"
                      value={phoneValue}
                      onChange={e => setPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Job Field</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter job field"
                      value={departmentValue}
                      onChange={e => setDepartment(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Qualification</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter qualification"
                      value={qualificationValue}
                      onChange={e => setQualification(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Skills</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your skills"
                      value={skillsValue}
                      onChange={e => setSkills(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Experience</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Experience Level"
                      value={experienceValue}
                      onChange={e => setExperience(e.target.value)}
                      required
                    />
                  </div>

                  <div className="d-flex gap-2 mt-4">

                    <button type="submit" className="btn btn-primary">
                      {id ? "Update Candidate" : "Register Candidate"}
                    </button>

                    <Link
                      to={id ? `/view/${id}` : "/"}
                      className="btn btn-outline-secondary text-decoration-none"
                    >
                      Cancel
                    </Link>

                  </div>

                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default AddEmployee