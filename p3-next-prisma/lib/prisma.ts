import { PrismaClient } from "@prisma/client";

// One client per process (the usual Next.js pattern). Creating it does not connect, so
// `next build` works without DATABASE_URL.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
