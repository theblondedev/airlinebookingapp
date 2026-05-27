import { connectDB } from "@/app/lib/mongodb";

export async function GET() {
  const db = await connectDB();

  const airports = await db.collection("airports")

    .find({})
    .sort({ name: 1 })
    .toArray();

  return Response.json(airports);
}