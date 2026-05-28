import axios from "axios";
import { create } from "zustand";
import type { DashboardKpi, FleetAlert, GPSLocation } from "@fms/types";

type DashboardState = {
  kpis: DashboardKpi;
  alerts: FleetAlert[];
  locations: GPSLocation[];
  loading: boolean;
  fetchDashboard: () => Promise<void>;
  applyLocation: (location: GPSLocation) => void;
  pushAlert: (alert: FleetAlert) => void;
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:4001/api"
});

export const useDashboardStore = create<DashboardState>((set) => ({
  kpis: {
    totalVehicles: 0,
    activeTrips: 0,
    fuelUsageToday: 0,
    maintenanceAlerts: 0,
    activeDrivers: 0
  },
  alerts: [],
  locations: [],
  loading: false,
  fetchDashboard: async () => {
    set({ loading: true });
    try {
      const [kpiRes, alertRes, locationRes] = await Promise.all([
        api.get<DashboardKpi>("/dashboard/kpis"),
        api.get<FleetAlert[]>("/alerts"),
        api.get<GPSLocation[]>("/gps/live")
      ]);
      set({
        kpis: kpiRes.data,
        alerts: alertRes.data,
        locations: locationRes.data
      });
    } finally {
      set({ loading: false });
    }
  },
  applyLocation: (location) =>
    set((state) => ({
      locations: [
        ...state.locations.filter(
          (entry) => entry.vehicleId !== location.vehicleId
        ),
        location
      ]
    })),
  pushAlert: (alert) =>
    set((state) => ({
      alerts: [alert, ...state.alerts].slice(0, 20)
    }))
}));
