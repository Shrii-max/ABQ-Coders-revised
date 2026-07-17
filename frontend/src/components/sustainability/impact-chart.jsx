import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
function ImpactChart({ data }) {
  return <div className="h-80 w-full rounded-2xl border border-border bg-card p-4 shadow-card">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip
    contentStyle={{
      borderRadius: 12,
      border: "1px solid var(--color-border)",
      background: "var(--color-card)"
    }}
  />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="items" name="Items reused" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="co2" name="CO₂ avoided (kg)" fill="var(--color-terracotta)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>;
}
export {
  ImpactChart
};
