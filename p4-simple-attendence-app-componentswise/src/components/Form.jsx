import {useContext} from "react";
import { StudentCtx } from "../contexts/GGStudents";

function Form() {
  const {
    studentName,
    setStudentName,
    editMode,
    submitHandeler,
  } = useContext(StudentCtx);

  return (
    <form onSubmit={submitHandeler}>
      <input
        type="text"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
      />
      <button type="submit">
        {editMode ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}

export default Form;
