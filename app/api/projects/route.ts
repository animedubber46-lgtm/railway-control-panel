import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { slugify } from "@/lib/utils";
import { projectSchema } from "@/lib/validators";

export async function GET() {
  const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const projects = await db.project.findMany({ where: { userId: user.id }, orderBy: { updatedAt: "desc" } });
  return NextResponse.json({ projects });
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const parsed = projectSchema.parse(await req.json());
    const base = slugify(parsed.name);
    let slug = base;
    let i = 1;
    while (await db.project.findUnique({ where: { slug } })) {
      i += 1;
      slug = `${base}-${i}`;
    }

    const project = await db.project.create({
      data: {
        userId: user.id,
        name: parsed.name,
        slug,
        description: parsed.description || undefined,
        runtime: parsed.runtime,
        sourceType: parsed.sourceType,
        sourceValue: parsed.sourceValue || undefined,
        railwayProjectId: parsed.railwayProjectId || undefined,
        railwayServiceId: parsed.railwayServiceId || undefined,
        railwayEnvId: parsed.railwayEnvId || undefined,
        buildCommand: parsed.buildCommand || undefined,
        startCommand: parsed.startCommand || undefined,
        rootDirectory: parsed.rootDirectory || undefined,
        envVars: parsed.envVars || {},
        tags: parsed.tags,
      },
    });

    return NextResponse.json({ ok: true, project });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Could not create project" }, { status: 400 });
  }
}
