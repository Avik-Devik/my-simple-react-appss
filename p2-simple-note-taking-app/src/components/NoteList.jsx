import React from "react";
import { useState } from 'react';

const NoteList = (props) => {
    const {notes, setNotes, setEditMode, setEditalbeleNote, setNoteTitle} = props;

    const removeHandeler = (noteId) => {
        const updateNotes = notes.filter((note) => note.id !== noteId);

        setNotes(updateNotes);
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
