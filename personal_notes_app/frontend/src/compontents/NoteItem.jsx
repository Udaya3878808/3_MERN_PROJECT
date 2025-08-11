import React from "react";

const NoteItem = ({ note, onDelete, onUpdate }) => {
  return (
    <div className="flex bg-white shadow-md rounded-lg p-4 gap-4">
      {note.image && (
        <img
          className="w-72 h-48 object-cover rounded-md"
          src={`http://localhost:5000${note.image}`}
          alt="note"
        />
      )}
      <div className="mt-2 flex flex-col justify-between h-full gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">{note.title}</h3>
          <p className="text-gray-700 text-sm mb-3">{note.content}</p>
        </div>
        <div className="flex gap-2">
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            onClick={() => onUpdate(note._id)}
          >
            Edit
          </button>
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            onClick={() => onDelete(note._id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteItem;
