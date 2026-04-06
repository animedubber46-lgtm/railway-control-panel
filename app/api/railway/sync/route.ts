import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fetchWorkspaceSnapshot, getRailwayTokenForUser } from "@/lib/railway";

export async function POST() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const token = await getRailwayTokenForUser(user.id);
    const snapshot = await fetchWorkspaceSnapshot(token);

    await db.railwayAccount.update({
      where: { userId: user.id },
      data: {
        workspaceSnapshot: snapshot,
        lastSyncAt: new Date(),
        lastValidatedAt: new Date(),
      },
    });

    return NextResponse.json({ ok: true, count: snapshot.length });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Sync failed" }, { status: 400 });
  }
}
