import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { connectDB } from "./db.js";

import Student from "./models/Student.js";
import User from "./models/User.js";
import Mark from "./models/Mark.js";
import Attendance from "./models/Attendance.js";

dotenv.config();

async function seed() {
  await connectDB();

  console.log("🗑  Clearing collections...");
  await Promise.all([
    Student.deleteMany({}),
    User.deleteMany({}),
    Mark.deleteMany({}),
    Attendance.deleteMany({})
  ]);

  const subjects = ["DBMS", "OS", "DAA", "CN", "Maths"];

  // ✅ All students including new ones
  const studentsData = [
    {
      rollNo: "23BCS13882",
      name: "Piyush Sethi",
      department: "CSE",
      semester: 3,
      email: "piyush@example.com",
      phone: "9999999999",
      password: "pass123",
      role: "student",
    },
    {
      rollNo: "23BCS11997",
      name: "Driti Khurana",
      department: "CSE",
      semester: 3,
      email: "driti@example.com",
      phone: "8888888888",
      password: "pass123",
      role: "student",
    },
    {
      rollNo: "23BCS13896",
      name: "Ravneet Singh Brar",
      department: "CSE",
      semester: 3,
      email: "ravneet@example.com",
      phone: "7777777777",
      password: "pass123",
      role: "student",
    },
    {
      rollNo: "23BCS12604",
      name: "Aditya Manhas",
      department: "CSE",
      semester: 3,
      email: "aditya@example.com",
      phone: "6666666666",
      password: "pass123",
      role: "student",
    },
    {
      rollNo: "23BCS12730",
      name: "Manjot Singh",
      department: "CSE",
      semester: 3,
      email: "manjot@example.com",
      phone: "5555555555",
      password: "pass123",
      role: "student",
    },
  ];

  console.log("👨‍🎓 Inserting students, users, marks & attendance...");
  for (const s of studentsData) {
    const student = await Student.create({
      rollNo: s.rollNo,
      name: s.name,
      department: s.department,
      semester: s.semester,
      email: s.email,
      phone: s.phone,
    });

    const passwordHash = await bcrypt.hash(s.password, 10);
    await User.create({
      rollNo: s.rollNo,
      name: s.name,
      role: s.role,
      passwordHash,
    });

    for (const subj of subjects) {
      const scored = 72 + Math.floor(Math.random() * 20); // random marks 72–91
      await Mark.create({
        student: student._id,
        subject: subj,
        maxMarks: 100,
        scored,
        examType: "Endsem",
      });

      const total = 36 + Math.floor(Math.random() * 8); // total lectures 36–43
      const attended = total - Math.floor(Math.random() * 5);
      await Attendance.create({
        student: student._id,
        subject: subj,
        totalLectures: total,
        attendedLectures: attended,
      });
    }

    console.log(`✅ Added ${s.rollNo} (${s.name})`);
  }

  console.log("🛡  Creating admin user...");
  const adminHash = await bcrypt.hash("admin123", 10);
  await User.create({
    rollNo: "admin",
    name: "Administrator",
    role: "admin",
    passwordHash: adminHash,
  });
  console.log("✅ Admin user created (rollNo=admin, pass=admin123)");

  console.log("🎉 Seeding complete!");
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
