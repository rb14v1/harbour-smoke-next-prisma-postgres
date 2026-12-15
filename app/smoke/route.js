import { PrismaClient } from "@prisma/client";

export const dynamic = "force-dynamic"; // never run at build time: needs the database

let prisma;

export async function GET() {
  if (!process.env.DATABASE_URL) return Response.json({ ok: false, error: "DATABASE_URL is not set" }, { status: 500 });
  try {
    prisma ??= new PrismaClient();
    const row = await prisma.ping.create({ data: { note: "smoke" } });
    const back = await prisma.ping.findUnique({ where: { id: row.id } });
    return Response.json({ ok: back?.note === "smoke", store: "postgres", id: row.id });
  } catch (err) {
    return Response.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
