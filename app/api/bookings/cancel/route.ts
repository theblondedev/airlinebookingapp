import { connectDB } from "@/app/lib/mongodb";

export async function PATCH(request: Request) {
  const { searchParams } = new URL(request.url);
  const ref = searchParams.get("ref");

   if (!ref) {
      return Response.json({ message: "Ref is required." }, { status: 400 });}

  const db = await connectDB();

  const result = await db.collection("bookings").updateOne(
    { ref },

        { $set: { status: "cancelled" } }
  );

  if (result.matchedCount === 0) {

    return Response.json({ message: "Booking not found" }, { status: 404 });
  }

      return Response.json({ message: "Booking cancelled" }, { status: 200 });}