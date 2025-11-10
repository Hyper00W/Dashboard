import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import authRouter from "./routes/auth.js";
import studentsRouter from "./routes/students.js";
import { requireAuth } from "./middleware/auth.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => res.send("Student Dashboard API is running"));
app.use("/api/auth", authRouter);
app.use("/api/students", requireAuth, studentsRouter);

const port = process.env.PORT || 5055;
connectDB().then(() => app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`)));
