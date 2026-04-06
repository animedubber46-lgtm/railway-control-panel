import { Card } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";

export default async function SettingsPage() {
  const user = await requireUser();

  return (
    <div className="space-y-6">
      <Card>
        <h1 className="text-2xl font-semibold">Account settings</h1>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Name</p>
            <p className="mt-1">{user.name}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Email</p>
            <p className="mt-1">{user.email}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Role</p>
            <p className="mt-1">{user.role}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Railway status</p>
            <p className="mt-1">{user.railwayAccount ? "Connected" : "Not connected"}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
