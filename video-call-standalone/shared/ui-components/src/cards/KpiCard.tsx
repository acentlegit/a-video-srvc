type KpiCardProps = {
  label: string;
  value: string | number;
  delta?: string;
};

export const KpiCard = ({ label, value, delta }: KpiCardProps) => (
  <article className="rounded-lg border border-slate-800 bg-slate-900 p-4 shadow-lg shadow-slate-950/20">
    <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
    <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    {delta ? <p className="mt-1 text-xs text-emerald-400">{delta}</p> : null}
  </article>
);
