import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function MarksChart({ data }) {
  const formatted = data.map((d) => ({ name: d.subject, Marks: d.scored }));
  return (
    <div className="card">
      <div className="label">Marks Overview</div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={formatted}>
          <XAxis dataKey="name" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Bar dataKey="Marks" fill="#4287f5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
