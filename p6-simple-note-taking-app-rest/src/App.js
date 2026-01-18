import { useState, useEffect } from "react";
import "./App.css";
import NoteTakingFrom from "./components/NoteTakingFrom";
import NoteList from "./components/NoteList";

function App() {
  const [noteTitle, setNoteTitle] = useState("");
  const [notes, setNotes] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editableNote, setEditalbeleNote] = useState(null);

    const getAllNotes = () => {
        fetch(`http://localhost:4000/notes`)
            .then(res => res.json())
            .then((data) => {
                setNotes(data);
            });
    }

  return (
    <div className="App">
      <NoteTakingFrom
        noteTitle={noteTitle}
        setNoteTitle={setNoteTitle}
        notes={notes}
        setNotes={setNotes}
        editMode={editMode}
        setEditMode={setEditMode}
        editableNote={editableNote}
        setEditalbeleNote={setEditalbeleNote}
        getAllNotes={getAllNotes}
      />
      <NoteList
        notes={notes}
        setNotes={setNotes}
        setEditMode={setEditMode}
        setEditalbeleNote={setEditalbeleNote}
        setNoteTitle={setNoteTitle}
        getAllNotes={getAllNotes}
      />
    </div>
  );
}

export default App;
