import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { emitWidgetEvent } from "@fms/utils";

const utilizationData = [
  { month: "Jan", utilization: 71, fuelEfficiency: 5.4 },
  { month: "Feb", utilization: 74, fuelEfficiency: 5.2 },
  { month: "Mar", utilization: 79, fuelEfficiency: 5.6 },
  { month: "Apr", utilization: 81, fuelEfficiency: 5.9 },
  { month: "May", utilization: 85, fuelEfficiency: 6.1 }
];

function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "#f8fafc", padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>Analytics Widget</h2>
      <p>Fleet utilization, fuel, driver performance, and maintenance cost trends.</p>
      <button
        type="button"
        onClick={() =>
          emitWidgetEvent({
            source: "analytics-widget",
            type: "ANALYTICS_EXPORTED"
          })
        }
        style={{
          border: "1px solid #0ea5e9",
          background: "transparent",
          color: "#7dd3fc",
          borderRadius: 6,
          padding: "8px 12px",
          marginBottom: 12
        }}
      >
        Export report
      </button>
      <div style={{ height: 420, border: "1px solid #334155", borderRadius: 12, padding: 12 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={utilizationData}>
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="utilization" stroke="#22d3ee" />
            <Line type="monotone" dataKey="fuelEfficiency" stroke="#a78bfa" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;
