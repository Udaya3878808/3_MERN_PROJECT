import Note from "../models/note.js";

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const image = req.file ? `/uploads/images/${req.file.filename}` : null;

    const note = new Note({
      title,
      content,
      image,
    });

    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    res.status(500).json({
      message: "Error creating note",
      error,
    });
  }
};

export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching notes",
      error,
    });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.json({
      message: "Note deletd successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting note",
      error,
    });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const image = req.file ? `/uploads/images/${req.file.filename}` : null;

    const updatedFields = {
      title,
      content,
    };
    if (image) {
      updatedFields.image = image;
    }

    const note = await Note.findByIdAndUpdate(req.params.id, updatedFields, {
      new: true,
    });
    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.json(note);
  } catch (error) {
    res.status(500).json({
      message: "Error updating note",
      error,
    });
  }
};
