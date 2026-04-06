import { Sidebar } from "@/components/dashboard/sidebar";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="mb-8 flex items-center justify-between rounded-3xl border border-slate-800 bg-slate-900/70 p-5 shadow-soft">
        <div>
          <p className="text-sm text-slate-400">Signed in as</p>
          <h1 className="text-xl font-semibold">{user.name || user.email}</h1>
        </div>
        <form action="/api/auth/logout" method="post">
          <Button variant="ghost">Logout</Button>
        </form>
      </div>
      <div className="flex gap-6">
        <Sidebar pathname="/dashboard" />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
