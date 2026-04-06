import Link from "next/link";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  asChildHref?: string;
  children: ReactNode;
};

const styles = {
  primary: "bg-violet-600 hover:bg-violet-500 text-white",
  secondary: "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700",
  ghost: "bg-transparent hover:bg-slate-900 text-slate-200 border border-slate-800",
  danger: "bg-rose-600 hover:bg-rose-500 text-white",
};

export function Button({ variant = "primary", className, asChildHref, children, ...props }: Props) {
  const finalClass = cn(
    "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition shadow-soft disabled:opacity-60",
    styles[variant],
    className,
  );

  if (asChildHref) {
    return <Link href={asChildHref} className={finalClass}>{children}</Link>;
  }

  return (
    <button className={finalClass} {...props}>
      {children}
    </button>
  );
}
