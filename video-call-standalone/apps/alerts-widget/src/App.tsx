import { useEffect, useState } from "react";
import axios from "axios";
import type { FleetAlert } from "@fms/types";
import { emitWidgetEvent } from "@fms/utils";

function App() {
  const [alerts, setAlerts] = useState<FleetAlert[]>([]);

  useEffect(() => {
    axios
      .get<FleetAlert[]>(`${import.meta.env.VITE_API_URL ?? "http://localhost:4005/api"}/alerts`)
      .then((res) => setAlerts(res.data))
      .catch(console.error);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "#f8fafc", padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>Alerts & Notifications Widget</h2>
      <ul style={{ listStyle: "none", padding: 0, margin: "16px 0", display: "grid", gap: 8 }}>
        {alerts.map((alert) => (
          <li
            key={alert.id}
            onClick={() =>
              emitWidgetEvent({
                source: "alerts-widget",
                type: "ALERT_ACKNOWLEDGED",
                payload: { alertId: alert.id }
              })
            }
            style={{
              border: "1px solid #475569",
              borderRadius: 8,
              padding: 12,
              cursor: "pointer"
            }}
          >
            <strong>{alert.type}</strong> ({alert.severity})<br />
            <span style={{ fontSize: 13, opacity: 0.85 }}>{alert.message}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
