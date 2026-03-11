function StudentList(){

  const students = [
    {id:1,name:"Rahul",roll:"101",class:"BCA"},
    {id:2,name:"Amit",roll:"102",class:"BCA"}

  ]

  return(
    <div className="container mt-4">

      <h2 className="mb-4">Student List</h2>

      <table className="table table-bordered table-striped">

        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Class</th>
          </tr>
        </thead>

        <tbody>

          {students.map((s)=>(
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.roll}</td>
              <td>{s.class}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}

export default StudentList