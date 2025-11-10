import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, unique: true },
    name: String,
    department: String,
    semester: Number,
    email: String,
    phone: String,
  },
  { timestamps: true }
);

StudentSchema.index({ rollNo: 1 }, { unique: true });

export default mongoose.model("Student", StudentSchema);
