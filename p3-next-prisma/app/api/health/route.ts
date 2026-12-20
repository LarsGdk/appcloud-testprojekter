import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Health endpoint: 200 only when the database answers. build_marker is inlined at build time
// (NEXT_PUBLIC_*), so it shows which build is running (used by the rollback test).
export async function GET() {
  const build_marker = process.env.NEXT_PUBLIC_APPCLOUD_MARKER ?? null;
  try {
    await prisma.$queryRaw`SELECT 1`;
    return Response.json({ status: "ok", db: "ok", build_marker });
  } catch {
    return Response.json({ status: "error", db: "unreachable", build_marker }, { status: 503 });
  }
}
