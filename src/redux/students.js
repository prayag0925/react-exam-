const FETCH_STUDENTS = "FETCH_STUDENTS";

const initialState = {
  students: []
};

export const fetchStudents = () => async (dispatch) => {
  const res = await fetch("http://localhost:3001/students");
  const data = await res.json();

  dispatch({
    type: FETCH_STUDENTS,
    payload: data
  });
};

function reducer(state = initialState, action) {

  switch (action.type) {

    case FETCH_STUDENTS:
      return {
        ...state,
        students: action.payload
      };

    default:
      return state;
  }
}

export default reducer;