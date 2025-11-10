import express from "express";
import Student from "../models/Student.js";
import Mark from "../models/Mark.js";
import Attendance from "../models/Attendance.js";

const router = express.Router();

router.get("/:rollNo/profile", async (req, res) => {
  const student = await Student.findOne({ rollNo: req.params.rollNo });
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

router.get("/:rollNo/marks", async (req, res) => {
  const student = await Student.findOne({ rollNo: req.params.rollNo });
  if (!student) return res.status(404).json({ message: "Student not found" });
  const marks = await Mark.find({ student: student._id });
  res.json(marks);
});

router.get("/:rollNo/attendance", async (req, res) => {
  const student = await Student.findOne({ rollNo: req.params.rollNo });
  if (!student) return res.status(404).json({ message: "Student not found" });
  const attendance = await Attendance.find({ student: student._id });
  res.json(attendance);
});

router.get("/:rollNo/summary", async (req, res) => {
  const student = await Student.findOne({ rollNo: req.params.rollNo });
  if (!student) return res.status(404).json({ message: "Student not found" });

  const marks = await Mark.find({ student: student._id });
  const attendance = await Attendance.find({ student: student._id });

  const avg = marks.reduce((a, m) => a + m.scored, 0) / marks.length || 0;
  const totalLect = attendance.reduce((a, t) => a + t.totalLectures, 0);
  const attended = attendance.reduce((a, t) => a + t.attendedLectures, 0);
  const attendancePct = totalLect ? ((attended / totalLect) * 100).toFixed(1) : 0;

  res.json({ cgpa: (avg / 10).toFixed(2), attendancePct });
});

export default router;
