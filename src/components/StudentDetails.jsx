import { useDispatch } from "react-redux";
import { deleteStudent } from "../redux/studentActions";

function StudentDetails({student}){

  const dispatch = useDispatch()

  return(

    <div className="card p-3 mb-3">

      <h5>{student.name}</h5>
      <p>Roll: {student.roll}</p>
      <p>Class: {student.class}</p>

      <button
      className="btn btn-danger"
      onClick={()=>dispatch(deleteStudent(student.id))}
      >
        Delete
      </button>

    </div>

  )
}

export default StudentDetails