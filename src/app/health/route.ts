export function GET() {
  return Response.json(
    { status: "ok", service: "pitchwork-frontend" },
    { headers: { "Cache-Control": "no-store" } }
  );
}
