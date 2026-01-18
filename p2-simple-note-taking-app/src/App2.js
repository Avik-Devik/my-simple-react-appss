import { useState } from 'react';
import './App.css';
import NoteTakingFrom from './components/NoteTakingFrom';
import NoteList from './components/NoteList';

// component wise 

function App2() {
    const [noteTitle, setNoteTitle] = useState("");
    const [notes, setNotes] = useState([]);
    const [editMode, setEditMode] = useState(false);
    const [editableNote, setEditalbeleNote] = useState(null);

    return (
        <div className="App">
            <NoteTakingFrom 
                noteTitle = {noteTitle}
                setNoteTitle = {setNoteTitle}
                notes = {notes}
                setNotes = {setNotes}
                editMode = {editMode}
                setEditMode = {setEditMode}
                editableNote = {editableNote}
                setEditalbeleNote = {setEditalbeleNote}
            />
            <NoteList 
                notes = {notes}
                setNotes = {setNotes}
                setEditMode = {setEditMode}
                setEditalbeleNote = {setEditalbeleNote}
                setNoteTitle = {setNoteTitle}
            />
        </div>
    );
}

export default App2;
