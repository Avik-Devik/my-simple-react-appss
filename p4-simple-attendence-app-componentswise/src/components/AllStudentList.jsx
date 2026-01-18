import {useContext} from "react";
import { StudentCtx } from "../contexts/GGStudents";

export const AllStudentList = () => {

    const {
        students,
        editHandeler,
        removeHandeler,
        makePresentHandeler,
        makeAbsentHandeler,
    } = useContext(StudentCtx);

    return (
        <div className="list all-student-list">
            <h2>All Student</h2>
            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        <span>{student.name}</span>
                        <button onClick={() => editHandeler(student)}>Edit</button>
                        <button onClick={() => removeHandeler(student.id)}>Remove</button>
                        <button onClick={() => makePresentHandeler(student)}>
                            Present
                        </button>
                        <button onClick={() => makeAbsentHandeler(student)}>Absent</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
