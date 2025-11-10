import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    name: String,
    role: { type: String, enum: ["student", "admin"], default: "student" },
  },
  { timestamps: true }
);

UserSchema.index({ rollNo: 1 }, { unique: true });

export default mongoose.model("User", UserSchema);
