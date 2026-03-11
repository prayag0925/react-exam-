function StudentForm(){

  return(
    <div className="container mt-4">

      <h2 className="mb-4">Add Student</h2>

      <form className="card p-4 shadow">

        <div className="mb-3">
          <label className="form-label">Student Name</label>
          <input type="text" className="form-control"/>
        </div>

        <div className="mb-3">
          <label className="form-label">Roll Number</label>
          <input type="text" className="form-control"/>
        </div>

        <div className="mb-3">
          <label className="form-label">Class</label>
          <input type="text" className="form-control"/>
        </div>

        <button className="btn btn-primary">
          Add Student
        </button>

      </form>

    </div>
  )
}

export default StudentForm