import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { getRailwayTokenForUser, runServiceAction } from "@/lib/railway";
import { actionSchema } from "@/lib/validators";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const parsed = actionSchema.parse(await req.json());
    const token = await getRailwayTokenForUser(user.id);
    const result = await runServiceAction(token, parsed.action, parsed.serviceId, parsed.environmentId);

    if (parsed.projectId) {
      await db.deploymentLog.create({
        data: {
          projectId: parsed.projectId,
          status: parsed.action.toUpperCase(),
          trigger: "dashboard",
          summary: `${parsed.action} requested from control panel`,
          metadata: result,
        },
      });
      await db.project.update({ where: { id: parsed.projectId }, data: { lastDeploymentAt: new Date() } });
    }

    return NextResponse.json({ ok: true, result });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Service action failed" }, { status: 400 });
  }
}
