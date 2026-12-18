function Footer() {
  return (
    <footer className="bg-primary text-white mt-5 py-4">
      <div className="container">
        <div className="row">

          <div className="col-md-4">
            <h5>Nexora</h5>
            <p >
              Manage employees and organize your team easily.
            </p>
          </div>

          <div className="col-md-4">
            <h6>Our Services</h6>
            <p className="small mb-1">Employee Management</p>
            <p className="small mb-1">Team Organization</p>
            <p className="small mb-1">Employee Directory</p>
            <p className="small mb-1">Favourite Employees</p>
          </div>

          <div className="col-md-4">
            <h6>Contact Us</h6>
            <p className="mb-1">
              Email: nexora@gmail.com
            </p>
            <p className=" mb-0">
              We'd love to hear from you!
            </p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 Nexora. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer