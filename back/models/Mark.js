import mongoose from "mongoose";

const MarkSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    subject: String,
    maxMarks: Number,
    scored: Number,
    examType: String,
  },
  { timestamps: true }
);

export default mongoose.model("Mark", MarkSchema);
