import { useContext } from "react";
import { StudentCtx } from "../contexts/GGStudents";

function Form() {
    const {
        studentStates,
        dispatch
    } = useContext(StudentCtx);

    const submitHandeler = (e) => {
        e.preventDefault();
        if (!studentStates.studentName.trim()){
            return alert(`Please Enter a Name`);
        }

        studentStates.editMode ? dispatch ({
            type: "UPDATE_STUDENT",
            payload: {item: studentStates.editableStudents, propertyName: "name", propertyValue: studentStates.studentName},
        }) : dispatch ({
            type: "CREATE_STUDENT",
        });
    }

    return (
        <form onSubmit={submitHandeler}>
            <input
                type="text"
                value={studentStates.studentName}
                onChange={(e) => dispatch({type: "CHANGE_NAME", payload: e.target.value})}
            />
            <button type="submit">
                {studentStates.editMode ? "Update Student" : "Add Student"}
            </button>
        </form>
    );
}

export default Form;
