import { useContext } from "react";
import { StudentCtx } from "../contexts/GGStudents";

export const PresentList = () => {
    const { studentStates, dispatch } = useContext(StudentCtx);

    const presentStudentList = studentStates.students.filter(
        (student) => student.isPresent === true
    );

    return (
        <div className="list present-student-list">
            <h2>Present Student</h2>
            <ul>
                {presentStudentList.map((student) => (
                    <li key={student.id}>
                        <span>{student.name}</span>
                        <button
                            onClick={() =>
                                dispatch({
                                    type: "UPDATE_STUDENT",
                                    payload: {
                                        item: student,
                                        propertyName: "isPresent",
                                        propertyValue: !student.isPresent,
                                    },
                                })
                            }>
                            My Bad
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
