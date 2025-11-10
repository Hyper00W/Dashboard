export default function StatCard({ label, value, right }) {
  return (
    <div className="card">
      <div className="label">{label}</div>
      <div className="stat">{value}</div>
      {right && <div className="right">{right}</div>}
    </div>
  );
}
