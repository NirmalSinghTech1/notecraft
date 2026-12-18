import mongoose from "mongoose";

// Defining Schema
const notesSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: String, default: Date.now },
});

// Creating Note model
const Note = mongoose.model("Note", notesSchema);

export default Note;
