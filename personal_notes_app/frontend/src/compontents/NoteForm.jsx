import React, { useState, useEffect } from "react";

const NoteForm = ({ onSubmit, initialData = {}, isEditing = false }) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [image, setImage] = useState(null);

  useEffect(() => {
    setTitle(initialData?.title || "");
    setContent(initialData?.content || "");
    setImage(null);
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) formData.append("image", image);
    onSubmit(formData);
    setTitle("");
    setContent("");
    setImage(null);
  };

  return (
    <form className="flex justify-center mt-10 gap-5" onSubmit={handleSubmit}>
      <input
        className="border border-gray-600 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 "
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        className="border border-gray-600 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div>
        <label
          htmlFor="file-upload"
          className="border border-gray-600 rounded-md p-7 cursor-pointer inline-block focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {image ? image.name : "Choose Image"}
        </label>
        <input
          id="file-upload"
          type="file"
          className="hidden"
          onChange={(e) => setImage(e.target.files[0])}
        />
      </div>
      <button
        className="border border-gray-600 rounded-md p-2  focus:outline-none focus:ring-2 focus:ring-blue-500"
        type="submit"
      >
        {" "}
        {isEditing ? "Update" : "Create"}
      </button>
    </form>
  );
};

export default NoteForm;
