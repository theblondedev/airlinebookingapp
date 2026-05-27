import { connectDB } from "@/app/lib/mongodb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orig = searchParams.get("orig");

  if (!orig) return Response.json([], { status: 400 });
  const db = await connectDB();

  const schedules = await db.collection("schedules").distinct("dest", { origin: orig });

  const airports = await db.collection("airports")
    .find({ code: { $in: schedules } })
    .toArray();
  return Response.json(airports);
}