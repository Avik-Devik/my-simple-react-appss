import { useState } from 'react';
import './App.css';

function App() {
  const[noteTitle, setNoteTitle] = useState("");
  const[notes, setNotes] = useState([]);
  const[editMode, setEditMode] = useState(false);
  const[editableNote, setEditalbeleNote] = useState(null);

  const submitHandeler = (event) => {
    event.preventDefault();
    editMode ? updateHandeler() : creatHandeler();
  }

  const creatHandeler = () => {
    if(!noteTitle) {
      return alert(`Please Write something`);
    }
    console.log(noteTitle);

    const note = {
      id: Date.now() + "",
      title: noteTitle
    }

    setNotes([...notes, note]);
    setNoteTitle("");
  }

  const removeHandeler = (noteId) => {
    const updateNotes = notes.filter((note) => note.id !== noteId);
    
    setNotes(updateNotes);
  }

  const editHandeler = (note) => {
    setEditMode(true);
    setEditalbeleNote(note);
    setNoteTitle(note.title);
  }

  const updateHandeler = () => {
    const updatedNotes = notes.map((note) => {
      if(note.id === editableNote.id){
        return{...note, title: noteTitle};
      }
      return note;
    });
    console.log(updatedNotes);
    setNotes(updatedNotes);
    setNoteTitle("");  //my line
    setEditMode(false); //my line
    setEditalbeleNote(null);
  }

  return (
    <div className="App">
      <form onSubmit={submitHandeler}>
        <input type="text" value={noteTitle} onChange={(event) => setNoteTitle(event.target.value)}/>
        <button type="submit">{editMode? "Update Note" : "Add Note"}</button>
      </form>
      <div className="notes">
        <h2>All Notes</h2>
        <ul className='note-list'>
        {notes.map(note => (
          <li key={note.id}>
            <span>{note.title}</span>
            <button onClick={() => editHandeler(note)}>Edit</button>
            <button onClick={() => removeHandeler(note.id)}>Remove</button>
          </li>
        ))}
      </ul>
      </div>
      
    </div>
  );
}

export default App;
