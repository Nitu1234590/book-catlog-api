import mongoose from "mongoose";

const bookSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    publishedYear: { type: Number }
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);