import { createContext, useState } from "react";

export const StudentCtx = createContext();

const StudentProvider = ({ children }) => {
    const [studentName, setStudentName] = useState("");
    const [students, setStudents] = useState([]);
    const [editMode, setEditMode] = useState(false);
    const [editableStudents, setEditableStudents] = useState(null);

    const updateStudent = (item, propertyName, propertyValue) => {
        const updatedStudentArray = students.map((student) => {
            if (student.id === item.id) {
                return { ...student, [propertyName]: propertyValue };
            }

            return student;
        });
        // console.log(updatedStudentArray);
        setStudents(updatedStudentArray);
    };

    const submitHandeler = (e) => {
        e.preventDefault();
        if (!studentName.trim()) {
            return alert(`Please Enter A Name`);
        }
        editMode ? updateHandeler() : creatHandeler();
    };

    const creatHandeler = () => {
        const newStudent = {
            id: Date.now() + "",
            name: studentName,
            isPresent: undefined,
        };

        setStudents([...students, newStudent]);
        setStudentName("");
    };

    const updateHandeler = () => {
        updateStudent(editableStudents, "name", studentName);
        setEditMode(false);
        setEditableStudents(null);
        setStudentName("");
    };

        const editHandeler = (student) => {
        setEditMode(true);
        setEditableStudents(student);
        setStudentName(student.name);
    };

    const removeHandeler = (studentId) => {
        const updatedStudentsArray = students.filter(
            (student) => student.id !== studentId
        );

        setStudents(updatedStudentsArray);
    };

    const makePresentHandeler = (student) => {
        if (student.isPresent === true || student.isPresent === false) {
            return alert(
                `The student is already in the ${student.isPresent === true ? "Present" : "Absent"
                } list`
            );
        }

        updateStudent(student, "isPresent", true);
    };

    const makeAbsentHandeler = (student) => {
        if (student.isPresent === true || student.isPresent === false) {
            return alert(
                `The student is already in the ${student.isPresent === true ? "Present" : "Absent"
                } list`
            );
        }

        updateStudent(student, "isPresent", false);
    };

        const toggleHandeler = (student) => {
        updateStudent(student, "isPresent", !student.isPresent);
    };

    const studentCtxValue = {
        studentName,
        setStudentName,
        students,
        setStudents,
        editMode,
        setEditMode,
        editableStudents,
        setEditableStudents,
        updateStudent,
        submitHandeler,
        creatHandeler,
        updateHandeler,
        editHandeler,
        removeHandeler,
        makePresentHandeler,
        makeAbsentHandeler,
        toggleHandeler,
    };

    return (
        <StudentCtx.Provider value={studentCtxValue}>
            {children}
        </StudentCtx.Provider>
    );
};

export default StudentProvider;