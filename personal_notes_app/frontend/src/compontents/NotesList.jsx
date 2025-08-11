import React from "react";
import NoteItem from "./NoteItem";
const NotesList = ({ notes, onDelete, onUpdate }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-6 mt-6">
      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default NotesList;
