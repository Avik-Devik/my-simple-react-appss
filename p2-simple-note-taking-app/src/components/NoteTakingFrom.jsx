import React from "react";
// import { useState } from 'react';

const NoteTakingFrom = (props) => {
    const {noteTitle, setNoteTitle, editMode, setEditMode, notes, setNotes, editableNote, setEditalbeleNote} = props;

    const submitHandeler = (event) => {
        event.preventDefault();
        editMode ? updateHandeler() : creatHandeler();
    }

    const creatHandeler = () => {
        if (!noteTitle) {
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

    const updateHandeler = () => {
        const updatedNotes = notes.map((note) => {
            if (note.id === editableNote.id) {
                return { ...note, title: noteTitle };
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
        <form onSubmit={submitHandeler}>
        <input
            type="text"
            value={noteTitle}
            onChange={(event) => setNoteTitle(event.target.value)}
        />
        <button type="submit">{editMode ? "Update Note" : "Add Note"}</button>
        </form>
    );
};

export default NoteTakingFrom;