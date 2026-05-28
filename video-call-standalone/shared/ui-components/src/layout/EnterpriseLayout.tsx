import type { PropsWithChildren, ReactNode } from "react";

type EnterpriseLayoutProps = PropsWithChildren<{
  title: string;
  navItems: string[];
  topActions?: ReactNode;
}>;

export const EnterpriseLayout = ({
  title,
  navItems,
  topActions,
  children
}: EnterpriseLayoutProps) => (
  <div className="min-h-screen bg-slate-950 text-slate-100">
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[280px_1fr]">
      <aside className="border-r border-slate-800 bg-slate-900 px-5 py-6">
        <h1 className="text-lg font-semibold tracking-wide">{title}</h1>
        <p className="mt-2 text-xs text-slate-400">Fleet Management System</p>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className="w-full rounded-md px-3 py-2 text-left text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>
      <main className="flex flex-col">
        <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/40 px-5 py-4 backdrop-blur">
          <h2 className="text-base font-medium">{title}</h2>
          <div className="flex items-center gap-2">{topActions}</div>
        </header>
        <section className="flex-1 p-5">{children}</section>
      </main>
    </div>
  </div>
);
