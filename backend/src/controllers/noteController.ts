import { type Request, type Response, type NextFunction } from "express";
import Note from "../models/Note.js";

const isValidNote = (title: unknown, content: unknown): boolean => {
  return (
    typeof title === "string" &&
    typeof content === "string" &&
    !title.trim() &&
    !content.trim()
  );
};

// GET ALL NOTES
const getAllNotes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const notes = await Note.find();

    return res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes: ", error);
    return next(error);
  }
};

// GET NOTE BY ID
const getNoteById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const note = await Note.findById(id);

    if (!note) return res.status(404).json({ message: "Note not found!" });

    return res.status(200).json(note);
  } catch (error) {
    console.error("Error in getNoteById: ", error);
    return next(error);
  }
};

// CREATE NOTE
const createNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, content } = req.body;

    if (!isValidNote(title, content)) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const newNote = new Note({ title, content });
    await newNote.save();

    console.log({ newNote });
    return res
      .status(201)
      .json({ message: "Note created successfully!", note: newNote });
  } catch (error) {
    console.error("Error in createNote: ", error);
    return next(error);
  }
};

// DELETE NOTE
const deleteNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const deletedNote = await Note.findByIdAndDelete(id);

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found!" });
    }

    return res.status(200).json({ message: "Note deleted successfully!" });
  } catch (error) {
    console.error("Error in DeleteNote: ", error);
    return next(error);
  }
};

// UPDATE NOTE BY ID
const updateNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;

    if (!isValidNote(title, content))
      return res
        .status(400)
        .json({ message: "Title and content are required." });

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { new: true, runValidators: true },
    );

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found." });
    }

    return res
      .status(200)
      .json({ message: "Note updated successfully!", note: updatedNote });
  } catch (error) {
    console.error("Error in updateNote: ", error);
    return next(error);
  }
};

export { getAllNotes, getNoteById, createNote, deleteNote, updateNote };
