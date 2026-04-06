import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ServiceActions } from "@/components/service-actions";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export default async function ProjectDetailsPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const user = await requireUser();
  const project = await db.project.findFirst({
    where: { id: projectId, userId: user.id },
    include: { deploymentLogs: { orderBy: { createdAt: "desc" }, take: 10 } },
  });

  if (!project) notFound();

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold">{project.name}</h1>
              <Badge>{project.runtime.replaceAll("_", " ")}</Badge>
            </div>
            <p className="mt-2 text-sm text-slate-400">{project.description || "No description added."}</p>
            <div className="mt-4 grid gap-2 text-sm text-slate-300 md:grid-cols-2">
              <div><span className="text-slate-500">Source:</span> {project.sourceType} {project.sourceValue ? `• ${project.sourceValue}` : ""}</div>
              <div><span className="text-slate-500">Updated:</span> {formatDate(project.updatedAt)}</div>
              <div><span className="text-slate-500">Railway project:</span> {project.railwayProjectId || "Not linked"}</div>
              <div><span className="text-slate-500">Railway service:</span> {project.railwayServiceId || "Not linked"}</div>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold">Service controls</h2>
        <p className="mt-2 text-sm text-slate-400">Use linked Railway IDs to trigger actions from this panel.</p>
        {project.railwayServiceId && project.railwayEnvId ? (
          <div className="mt-5">
            <ServiceActions serviceId={project.railwayServiceId} environmentId={project.railwayEnvId} projectId={project.id} />
          </div>
        ) : (
          <p className="mt-4 text-sm text-amber-300">Link a Railway service and environment to enable deploy controls.</p>
        )}
      </Card>

      <Card>
        <h2 className="text-xl font-semibold">Environment variables</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
          <pre className="text-sm text-slate-300">{JSON.stringify(project.envVars || {}, null, 2)}</pre>
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold">Deployment timeline</h2>
        <div className="mt-4 space-y-3">
          {project.deploymentLogs.length === 0 && <p className="text-sm text-slate-400">No deployment logs stored yet.</p>}
          {project.deploymentLogs.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{item.status}</Badge>
                {item.trigger && <Badge>{item.trigger}</Badge>}
                <span className="text-sm text-slate-500">{formatDate(item.createdAt)}</span>
              </div>
              {item.summary && <p className="mt-2 text-sm text-slate-300">{item.summary}</p>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
