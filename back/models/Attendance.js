import mongoose from "mongoose";

const AttendanceSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    subject: String,
    totalLectures: Number,
    attendedLectures: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Attendance", AttendanceSchema);
