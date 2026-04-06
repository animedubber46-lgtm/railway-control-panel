import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ConnectRailwayForm } from "@/components/connect-railway-form";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireUser();
  const projects = await db.project.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    include: { deploymentLogs: { orderBy: { createdAt: "desc" }, take: 1 } },
  });

  const snapshot = (user.railwayAccount?.workspaceSnapshot as any[] | null) || [];
  const activeDeployments = snapshot.flatMap((project) => project.services || []).filter((service) => service.latestDeployment?.status === "SUCCESS").length;
  const failedDeployments = snapshot.flatMap((project) => project.services || []).filter((service) => ["FAILED", "CRASHED"].includes(service.latestDeployment?.status)).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card><div className="text-sm text-slate-400">Saved projects</div><div className="mt-2 text-3xl font-semibold">{projects.length}</div></Card>
        <Card><div className="text-sm text-slate-400">Railway projects</div><div className="mt-2 text-3xl font-semibold">{snapshot.length}</div></Card>
        <Card><div className="text-sm text-slate-400">Active deployments</div><div className="mt-2 text-3xl font-semibold">{activeDeployments}</div></Card>
        <Card><div className="text-sm text-slate-400">Failed deployments</div><div className="mt-2 text-3xl font-semibold">{failedDeployments}</div></Card>
      </div>

      <ConnectRailwayForm tokenHint={user.railwayAccount?.tokenHint} accountEmail={user.railwayAccount?.accountEmail ?? null} />

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Recent projects</h2>
            <p className="text-sm text-slate-400">Linked apps you can manage from this panel.</p>
          </div>
          <Button asChildHref="/dashboard/projects/new">New project</Button>
        </div>
        <div className="space-y-3">
          {projects.length === 0 && <p className="text-sm text-slate-400">No projects yet.</p>}
          {projects.map((project) => (
            <div key={project.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{project.name}</h3>
                    <Badge>{project.runtime.replaceAll("_", " ")}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">Updated {formatDate(project.updatedAt)}</p>
                </div>
                <div className="flex items-center gap-3">
                  {project.deploymentLogs[0] && <Badge>{project.deploymentLogs[0].status}</Badge>}
                  <Button variant="secondary" asChildHref={`/dashboard/projects/${project.id}`}>Open</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
