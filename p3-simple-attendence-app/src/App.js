import './App.css';
import { useState } from 'react';

function App() {
  const [studentName, setStudentName] = useState("");
  const [students, setStudents] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editableStudents, setEditableStudents] = useState(null);

  const presentStudentList = students.filter(student => student.isPresent === true);

  const absentStudentList = students.filter(student => student.isPresent === false);

  const submitHandeler = (e) => {
    e.preventDefault();
    if (!studentName.trim()) {
      return alert(`Teri ma ki cu`)
    }
    editMode ? updateHandeler() : creatHandeler();
  }

  const creatHandeler = () => {
    const newStudent = {
      id: Date.now() + "",
      name: studentName,
      isPresent: undefined,
    };

    setStudents([...students, newStudent]);
    setStudentName("");
  }

  const removeHandeler = (studentId) => {
    const updatedStudentsArray = students.filter(student => student.id !== studentId)

    setStudents(updatedStudentsArray);
  }

  const editHandeler = (student) => {
    setEditMode(true);
    setEditableStudents(student);
    setStudentName(student.name);
  }

  const updateHandeler = () => {
    // const updatedStudentArray = students.map((student) => {
    //   if(student.id === editableStudents.id) {
    //     return { ...student, name: studentName};
    //   }

    //   return student;
    // });
    // console.log(updatedStudentArray);
    // setStudents(updatedStudentArray);

    updateStudent(editableStudents, "name", studentName);

    setEditMode(false);
    setEditableStudents(null);
    setStudentName("");
  }

  const makePresentHandeler = (student) => {
    if(student.isPresent === true || student.isPresent === false) {
      return alert(`The student is already in the ${student.isPresent === true ? "Present" : "Absent"} list`)
    }

    // const updatedStudentArray = students.map((item) => {
    //   if (item.id === student.id) {
    //     return {...item, isPresent: true};
    //   }
    //   return item;
    // });
    // setStudents(updatedStudentArray);

    updateStudent(student, "isPresent", true);
  };

  const makeAbsentHandeler = (student) => {
    if(student.isPresent === true || student.isPresent === false) {
      return alert(`The student is already in the ${student.isPresent === true ? "Present" : "Absent"} list`)
    }

    // const updatedStudentArray = students.map((item) => {
    //   if (item.id === student.id) {
    //     return {...item, isPresent: false};
    //   }
    //   return item;
    // });
    // setStudents(updatedStudentArray);

    updateStudent(student, "isPresent", false);
  };

  const toggleHandeler = (student) => {
    // const updatedStudentArray = students.map((item) => {
    //   if (item.id === student.id) {
    //     return {...item, isPresent: !item.isPresent};
    //   }
    //   return item;
    // });
    // setStudents(updatedStudentArray);

    updateStudent(student, "isPresent", !student.isPresent);
  }

  const updateStudent = (item, propertyName, propertyValue) => {
    const updatedStudentArray = students.map((student) => {
      if(student.id === item.id) {
        return { ...student, [propertyName]: propertyValue};
      }

      return student;
    });
    // console.log(updatedStudentArray);
    setStudents(updatedStudentArray);
  }

  return (
    <div className="App">
      <form onSubmit={submitHandeler}>
        <input type="text" value={studentName} onChange={(e) => setStudentName(e.target.value)}/>
        <button type="submit">{editMode ? "Update Student" : "Add Student"}</button>
      </form>
      <div className="student-section">
        <div className="list all-student-list">
          <h2>All Student</h2>
          <ul>
            {students.map(student => (
              <li key={student.id}>
                <span>{student.name}</span>
                <button onClick={() => editHandeler(student)}>Edit</button>
                <button onClick={() => removeHandeler(student.id)}>Remove</button>
                <button onClick={() => makePresentHandeler(student)}>Present</button>
                <button onClick={() => makeAbsentHandeler(student)}>Absent</button>
              </li>
            ))}
          </ul>
        </div>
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
        <div className="list absent-student-list">
          <h2>Absent Student</h2>
          <ul>
            {absentStudentList.map((student) => (
              <li key={student.id}>
                <span>{student.name}</span>
                <button onClick={() => toggleHandeler(student)}>My Bad</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
