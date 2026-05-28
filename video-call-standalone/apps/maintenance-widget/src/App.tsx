import { useEffect, useState } from "react";
import axios from "axios";
import type { MaintenanceLog } from "@fms/types";
import { emitWidgetEvent } from "@fms/utils";

function App() {
  const [logs, setLogs] = useState<MaintenanceLog[]>([]);

  useEffect(() => {
    axios
      .get<MaintenanceLog[]>(
        `${import.meta.env.VITE_API_URL ?? "http://localhost:4002/api"}/maintenance`
      )
      .then((res) => setLogs(res.data))
      .catch(console.error);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "#f8fafc", padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>Maintenance Widget</h2>
      <p>Service schedules, reminders, and maintenance history.</p>
      <div style={{ marginTop: 16, display: "grid", gap: 8 }}>
        {logs.map((log) => (
          <article
            key={log.id}
            onClick={() =>
              emitWidgetEvent({
                source: "maintenance-widget",
                type: "MAINTENANCE_SELECTED",
                payload: { maintenanceId: log.id, vehicleId: log.vehicleId }
              })
            }
            style={{
              border: "1px solid #334155",
              borderRadius: 8,
              padding: 12,
              cursor: "pointer"
            }}
          >
            <strong>{log.maintenanceType}</strong> - Vehicle {log.vehicleId}
            <div style={{ fontSize: 13, opacity: 0.8 }}>Next service: {log.nextServiceDate}</div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default App;
