import type { ReactNode } from "react";
import { DashboardSidebar } from "./DashboardSidebar";

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#080D1B] text-slate-100">
      <DashboardSidebar />
      <main className="min-h-screen lg:ml-64">
        <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 lg:px-10 lg:py-8">{children}</div>
      </main>
    </div>
  );
}
