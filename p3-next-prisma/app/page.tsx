import { prisma } from "@/lib/prisma";

// Rendered per request: every visit writes a row and reads the count (DB-backed page).
export const dynamic = "force-dynamic";

export default async function Home() {
  await prisma.visit.create({ data: { path: "/" } });
  const visits = await prisma.visit.count();
  return (
    <main>
      <h1>AppCloud testprojekt 3</h1>
      <p>Next.js App Router + PostgreSQL via Prisma.</p>
      <p data-testid="visits">Besøg i databasen: {visits}</p>
      <p data-testid="build-marker">Build-markør: {process.env.NEXT_PUBLIC_APPCLOUD_MARKER ?? "ingen"}</p>
    </main>
  );
}
