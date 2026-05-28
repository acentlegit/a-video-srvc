import { useEffect, useState } from "react";
import axios from "axios";
import type { Vehicle } from "@fms/types";
import { emitWidgetEvent } from "@fms/utils";

function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    axios
      .get<Vehicle[]>(`${import.meta.env.VITE_API_URL ?? "http://localhost:4002/api"}/vehicles`)
      .then((res) => setVehicles(res.data))
      .catch(console.error);
  }, []);

  return (
    <div style={{ fontFamily: "Inter, sans-serif", padding: 16, background: "#020617", color: "#f8fafc" }}>
      <h2 style={{ marginTop: 0 }}>Vehicle Management Widget</h2>
      <p>Embeddable Element widget with CRUD-ready vehicle state.</p>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
        <thead>
          <tr>
            <th align="left">Registration</th>
            <th align="left">Type</th>
            <th align="left">Status</th>
            <th align="left">Insurance Expiry</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((vehicle) => (
            <tr
              key={vehicle.id}
              onClick={() =>
                emitWidgetEvent({
                  source: "vehicle-widget",
                  type: "VEHICLE_SELECTED",
                  payload: { vehicleId: vehicle.id }
                })
              }
              style={{ cursor: "pointer" }}
            >
              <td>{vehicle.registrationNumber}</td>
              <td>{vehicle.vehicleType}</td>
              <td>{vehicle.status}</td>
              <td>{vehicle.insuranceExpiry}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
