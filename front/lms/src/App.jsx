import { useEffect, useState } from "react";
import "./index.css";
import Login from "./components/Login.jsx";
import StatCard from "./components/StatCard.jsx";
import MarksChart from "./components/MarksChart.jsx";
import AttendanceTable from "./components/AttendanceTable.jsx";
import { fetchSummary, fetchProfile, fetchMarks, fetchAttendance } from "./api.js";

export default function App() {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    const rollNo = localStorage.getItem("rollNo");
    return token && rollNo ? { rollNo } : null;
  });

  const [rollNo, setRollNo] = useState(() => localStorage.getItem("rollNo") || "23BCS13882");
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [summary, setSummary] = useState(null);
  const [marks, setMarks] = useState([]);
  const [attendance, setAttendance] = useState([]);

  async function load() {
    const token = localStorage.getItem("token");
    const rn = (rollNo || localStorage.getItem("rollNo") || "").trim();
    if (!token) return alert("Please login again.");
    if (!rn) return alert("Enter a valid Roll No.");

    setLoading(true);
    try {
      const [p, s, m, a] = await Promise.all([
        fetchProfile(rn),
        fetchSummary(rn),
        fetchMarks(rn),
        fetchAttendance(rn)
      ]);
      setProfile(p);
      setSummary(s);
      setMarks(m);
      setAttendance(a);
    } catch (e) {
      console.error("Error loading data:", e);
      alert("Failed to load data. Check backend running & rollNo exists.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (user) load(); }, [user]);

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="container">
      <div className="header">
        <h1>🎓 Student Dashboard</h1>
        <div className="kpi">
          <input
            className="input"
            placeholder="Enter Roll No"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
          />
          <button className="input" onClick={load} disabled={loading}>
            {loading ? "Loading..." : "Fetch"}
          </button>
          <button
            className="input"
            onClick={() => {
              localStorage.clear();
              setUser(null);
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {profile && summary ? (
        <>
          <div className="grid">
            <div className="col" style={{ gridColumn: "span 4" }}>
              <div className="card">
                <div className="label">Profile</div>
                <div style={{ fontSize: 18, fontWeight: 700, marginTop: 8 }}>{profile.name}</div>
                <div style={{ color: "#9aa4c7", marginTop: 4 }}>
                  Roll: {profile.rollNo} • Dept: {profile.department} • Sem: {profile.semester}
                </div>
              </div>
            </div>

            <div className="col" style={{ gridColumn: "span 4" }}>
              <StatCard label="CGPA (approx)" value={summary.cgpa} right="Avg % / 10" />
            </div>

            <div className="col" style={{ gridColumn: "span 4" }}>
              <StatCard label="Attendance" value={`${summary.attendancePct}%`} right="Overall" />
            </div>

            <div className="col" style={{ gridColumn: "span 7" }}>
              <MarksChart data={marks} />
            </div>

            <div className="col" style={{ gridColumn: "span 5" }}>
              <AttendanceTable rows={attendance} />
            </div>
          </div>

          <div className="footer">© {new Date().getFullYear()} Student Dashboard</div>
        </>
      ) : (
        <div className="card">Enter a valid Roll No and click Fetch.</div>
      )}
    </div>
  );
}
