import React from "react";

const NoteList = (props) => {
    const { notes, setNotes, setEditMode, setEditalbeleNote, setNoteTitle, getAllNotes } = props;

    const removeHandeler = (noteId) => {
        fetch(`http://localhost:4000/notes/${noteId}`, {
            method: "DELETE"
        })
        .then(() => {
            getAllNotes();
        })
    }

    const editHandeler = (note) => {
        setEditMode(true);
        setEditalbeleNote(note);
        setNoteTitle(note.title);
    }

    return (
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
    );
};

export default NoteList;