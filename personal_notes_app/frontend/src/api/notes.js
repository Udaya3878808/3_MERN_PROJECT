import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getNotes = () => {
  return API.get("/api/notes");
};

export const createNote = (formData) => {
  return API.post("/api/notes", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const updateNote = (id, formData) => {
  return API.put(`api/notes/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deleteNote = (id) => {
  return API.delete(`/api/notes/${id}`);
};
