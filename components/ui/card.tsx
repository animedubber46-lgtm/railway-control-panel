import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-soft backdrop-blur", className)}>{children}</div>;
}
