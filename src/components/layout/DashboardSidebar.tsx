"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Bot,
  BriefcaseBusiness,
  LayoutDashboard,
  Map,
  MessageSquareText,
  PieChart,
  UserRound,
  FileText,
  Library,
} from "lucide-react";

const items = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Assessment", href: "/assessment", icon: PieChart },
  { label: "Careers", href: "/recommendations", icon: BriefcaseBusiness },
  { label: "Roadmap", href: "/roadmap", icon: Map },
  { label: "Resources", href: "/resources", icon: Library },
  { label: "Resume", href: "/resume", icon: FileText },
  { label: "Interview", href: "/interview", icon: MessageSquareText },
  { label: "AI Mentor", href: "/mentor", icon: Bot },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed bottom-0 left-0 top-0 z-40 hidden w-64 border-r border-white/8 bg-[#0B1222] px-4 py-5 lg:block">
      <Link href="/dashboard" className="flex items-center gap-3 px-2">
        <span className="grid size-10 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-sm font-bold text-cyan-300">AI</span>
        <span className="text-sm font-semibold">Career Navigator</span>
      </Link>
      <nav className="mt-8 flex flex-col gap-1">
        {items.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${active ? "border border-cyan-300/15 bg-cyan-300/10 text-cyan-200" : "text-slate-400 hover:bg-white/5 hover:text-slate-100"}`}>
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-5 left-4 right-4 flex flex-col gap-1 border-t border-white/8 pt-4">
        <Link href="/notifications" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5"><Bell size={18} /> Notifications</Link>
        <Link href="/profile" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5"><UserRound size={18} /> Profile</Link>
      </div>
    </aside>
  );
}
