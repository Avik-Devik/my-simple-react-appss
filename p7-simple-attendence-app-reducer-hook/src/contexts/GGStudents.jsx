import {useReducer, createContext, useState } from "react";
import { studentReducer } from "../reducers/studentRe";

export const StudentCtx = createContext();

// Here initState is the initial value for the 
// use reducer
const initState = {
    studentName: "",
    students: [],
    editMode: false,
    editableStudents: null,
}

const StudentProvider = ({ children }) => {
    // State Management with Reducer 
    const [studentStates, dispatch] = useReducer(studentReducer, initState)

    return (
        <StudentCtx.Provider value={{studentStates, dispatch}}>
            {children}
        </StudentCtx.Provider>
    );
};

export default StudentProvider;