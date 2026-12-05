export const dynamic = "force-dynamic";

// Frontend-only healthcheck (no database, no backend logic).
export async function GET() {
  return Response.json({ ok: true, mode: "frontend-only", version: "1.0.0" });
}
