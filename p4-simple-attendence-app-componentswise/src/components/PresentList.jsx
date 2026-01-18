import {useContext} from "react";
import { StudentCtx } from "../contexts/GGStudents";

export const PresentList = () => {

    const {students, toggleHandeler} = useContext(StudentCtx);

    const presentStudentList = students.filter(student => student.isPresent === true);

    return (
        <div className="list present-student-list">
            <h2>Present Student</h2>
            <ul>
                {presentStudentList.map((student) => (
                    <li key={student.id}>
                        <span>{student.name}</span>
                        <button onClick={() => toggleHandeler(student)}>My Bad</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
