import type { FleetAlert } from "@fms/types";

type AlertPanelProps = {
  alerts: FleetAlert[];
};

const severityClass: Record<FleetAlert["severity"], string> = {
  LOW: "border-slate-700 text-slate-300",
  MEDIUM: "border-amber-600/50 text-amber-200",
  HIGH: "border-orange-600/60 text-orange-200",
  CRITICAL: "border-rose-600/60 text-rose-200"
};

export const AlertPanel = ({ alerts }: AlertPanelProps) => (
  <section className="rounded-lg border border-slate-800 bg-slate-900 p-4">
    <h3 className="mb-3 text-sm font-semibold text-white">Active Alerts</h3>
    <div className="space-y-2">
      {alerts.map((alert) => (
        <article
          key={alert.id}
          className={`rounded-md border px-3 py-2 text-sm ${severityClass[alert.severity]}`}
        >
          <p className="font-medium">{alert.type}</p>
          <p className="mt-1 text-xs opacity-90">{alert.message}</p>
        </article>
      ))}
    </div>
  </section>
);
