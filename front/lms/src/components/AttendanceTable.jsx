export default function AttendanceTable({ rows }) {
  return (
    <div className="card">
      <div className="label">Attendance</div>
      <table style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Attended</th>
            <th>Total</th>
            <th>%</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.subject}</td>
              <td>{r.attendedLectures}</td>
              <td>{r.totalLectures}</td>
              <td>{((r.attendedLectures / r.totalLectures) * 100).toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
