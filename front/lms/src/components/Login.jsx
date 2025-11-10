import { useState } from "react";
import { login } from "../api.js";

export default function Login({ onLogin }) {
  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(rollNo, password);
      localStorage.setItem("token", data.token);
      localStorage.setItem("rollNo", data.rollNo);
      onLogin({ rollNo: data.rollNo, name: data.name });
    } catch {
      alert("Login failed. Check Roll No or Password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container" style={{ maxWidth: 400, marginTop: "15vh" }}>
      <div className="card" style={{ padding: 30 }}>
        <h2>Student Portal Login</h2>
        <form onSubmit={handleLogin}>
          <input
            className="input"
            placeholder="Roll Number"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
          />
          <input
            className="input"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="input" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
