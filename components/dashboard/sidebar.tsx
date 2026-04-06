import Link from "next/link";
import { FolderKanban, LayoutDashboard, Settings, PlugZap } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/projects/new", label: "New Project", icon: FolderKanban },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
  { href: "/dashboard#railway", label: "Railway Sync", icon: PlugZap },
];

export function Sidebar({ pathname }: { pathname: string }) {
  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-24 space-y-2 rounded-3xl border border-slate-800 bg-slate-900/70 p-4 shadow-soft">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition",
                active ? "bg-violet-600/20 text-white" : "text-slate-300 hover:bg-slate-800",
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
