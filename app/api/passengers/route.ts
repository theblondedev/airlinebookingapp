import { connectDB } from "@/app/lib/mongodb";

export async function GET() {
  const db = await connectDB();
  const passengers = await db.collection("passengers").find({}).toArray();

  return Response.json(passengers);
}