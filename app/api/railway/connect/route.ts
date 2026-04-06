import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { encryptString } from "@/lib/crypto";
import { db } from "@/lib/db";
import { validateRailwayToken } from "@/lib/railway";
import { railwayTokenSchema } from "@/lib/validators";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const parsed = railwayTokenSchema.parse(await req.json());
    const validation = await validateRailwayToken(parsed.token);

    await db.railwayAccount.upsert({
      where: { userId: user.id },
      update: {
        encryptedToken: encryptString(parsed.token),
        tokenHint: `${parsed.token.slice(0, 6)}••••${parsed.token.slice(-4)}`,
        accountEmail: validation.me.email || undefined,
        lastValidatedAt: new Date(),
      },
      create: {
        userId: user.id,
        encryptedToken: encryptString(parsed.token),
        tokenHint: `${parsed.token.slice(0, 6)}••••${parsed.token.slice(-4)}`,
        accountEmail: validation.me.email || undefined,
        lastValidatedAt: new Date(),
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Could not connect Railway" }, { status: 400 });
  }
}
