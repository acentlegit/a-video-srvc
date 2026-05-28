import { useEffect, useMemo, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Link, Route, Routes } from "react-router-dom";
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertPanel, EnterpriseLayout, KpiCard } from "@fms/ui-components";
import { useDashboardStore } from "./store/dashboard.store";
import { useRealtimeFleet } from "./hooks/useRealtimeFleet";

const DashboardHome = () => {
  const mapNodeRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const locations = useDashboardStore((state) => state.locations);
  const alerts = useDashboardStore((state) => state.alerts);
  const kpis = useDashboardStore((state) => state.kpis);
  const fetchDashboard = useDashboardStore((state) => state.fetchDashboard);

  useEffect(() => {
    fetchDashboard().catch(console.error);
  }, [fetchDashboard]);

  useEffect(() => {
    if (!mapNodeRef.current || mapRef.current) {
      return;
    }

    mapRef.current = new maplibregl.Map({
      container: mapNodeRef.current,
      style: "https://demotiles.maplibre.org/style.json",
      center: [77.5946, 12.9716],
      zoom: 5
    });

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) {
      return;
    }

    const markers = locations.map((location) => {
      const marker = new maplibregl.Marker({ color: "#10b981" })
        .setLngLat([location.longitude, location.latitude])
        .setPopup(
          new maplibregl.Popup().setHTML(
            `<strong>Vehicle ${location.vehicleId}</strong><br/>Speed: ${location.speedKph} km/h`
          )
        )
        .addTo(map);
      return marker;
    });

    return () => markers.forEach((marker) => marker.remove());
  }, [locations]);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard label="Total vehicles" value={kpis.totalVehicles} />
        <KpiCard label="Active trips" value={kpis.activeTrips} />
        <KpiCard label="Fuel usage (L)" value={kpis.fuelUsageToday} />
        <KpiCard label="Maintenance alerts" value={kpis.maintenanceAlerts} />
        <KpiCard label="Active drivers" value={kpis.activeDrivers} />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
        <section className="rounded-lg border border-slate-800 bg-slate-900 p-3">
          <h3 className="mb-3 text-sm font-semibold">Live GPS tracking map</h3>
          <div className="h-[430px] w-full overflow-hidden rounded-md" ref={mapNodeRef} />
        </section>
        <AlertPanel alerts={alerts} />
      </div>
    </div>
  );
};

const AnalyticsView = () => {
  const tripsByDay = useMemo(
    () => [
      { day: "Mon", trips: 72 },
      { day: "Tue", trips: 95 },
      { day: "Wed", trips: 88 },
      { day: "Thu", trips: 102 },
      { day: "Fri", trips: 110 }
    ],
    []
  );

  return (
    <section className="rounded-lg border border-slate-800 bg-slate-900 p-4">
      <h3 className="mb-4 text-sm font-semibold text-white">Trip volume analytics</h3>
      <div className="h-[420px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={tripsByDay}>
            <XAxis dataKey="day" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Bar dataKey="trips" fill="#38bdf8" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

function App() {
  useRealtimeFleet();

  return (
    <EnterpriseLayout
      title="Fleet Command Center"
      navItems={["Dashboard", "Vehicles", "Trips", "Maintenance", "Alerts"]}
      topActions={
        <>
          <Link className="rounded bg-slate-700 px-3 py-2 text-xs" to="/">
            Dashboard
          </Link>
          <Link className="rounded bg-sky-600 px-3 py-2 text-xs" to="/analytics">
            Analytics
          </Link>
        </>
      }
    >
      <Routes>
        <Route path="/" element={<DashboardHome />} />
        <Route path="/analytics" element={<AnalyticsView />} />
      </Routes>
    </EnterpriseLayout>
  );
}

export default App;
