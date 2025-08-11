import React, { useEffect, useState } from "react";
import { getNotes, createNote, deleteNote, updateNote } from "../api/notes";
import NoteForm from "../compontents/NoteForm";
import NotesList from "../compontents/NotesList";


const Home = () => {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);

  const fetchNotes = async () => {
    const res = await getNotes();
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleCreate = async (data) => {
    await createNote(data);
    fetchNotes();
  };
  const handleDelete = async (id) => {
    await deleteNote(id);
    fetchNotes();
  };
  const handleUpdate = async (id, data) => {
    await updateNote(id, data);
    setEditNote(null);
    fetchNotes();
  };

  return (
    <div>
      <NoteForm
        onSubmit={
          editNote ? (data) => handleUpdate(editNote._id, data) : handleCreate
        }
        initialData={editNote}
        isEditing={!editNote}
      />

      <NotesList
        notes={notes}
        onDelete={handleDelete}
        onUpdate={(id) => {
          const noteToEdit = notes.find((note) => note._id === id);
          setEditNote(noteToEdit);
        }}
      />
    </div>
  );
};

export default Home;
