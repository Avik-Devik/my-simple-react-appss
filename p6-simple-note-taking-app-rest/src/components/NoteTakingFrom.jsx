import { useEffect } from "react";

const NoteTakingFrom = (props) => {
    const { noteTitle, setNoteTitle, editMode, setEditMode, notes, setNotes, editableNote, setEditalbeleNote, getAllNotes } = props;

    useEffect(() => {
        getAllNotes();
    }, []);

    const submitHandeler = (event) => {
        if (!noteTitle) {
            return alert(`Please Write something`);
        }

        event.preventDefault();
        editMode ? updateHandeler() : creatHandeler();
    }

    const creatHandeler = () => {
        // console.log(noteTitle);

        const note = {
            id: Date.now() + "",
            title: noteTitle
        }

        fetch(`http://localhost:4000/notes`, {
            method: "POST",
            body: JSON.stringify(note),
            headers: {
                "Content-Type": "application/json",
            },
        })
            .then(() => {getAllNotes();});

        // setNotes([...notes, note]); // previously used
        setNoteTitle("");
    }

    const updateHandeler = () => {
        fetch(`http://localhost:4000/notes/${editableNote.id}`, {
            method: "PUT",
            body: JSON.stringify({...editableNote, title: noteTitle}),
            headers: {
                "Content-Type": "application/json",
            },
        })
        .then(() => {
            getAllNotes();
        });
        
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