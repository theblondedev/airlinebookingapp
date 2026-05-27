// app/api/bookings/[id]/route.ts
import { connectDB } from "@/app/lib/mongodb";
import { ObjectId } from "mongodb";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const db = await connectDB();
    const { id } = await params;

  const booking = await db.collection("bookings").findOne({ _id: new ObjectId(id) });
  const schedule = await db.collection("schedules").findOne({ _id: booking?.scheduleId });
  const passenger = await db.collection("passengers").findOne({ _id: booking?.passengerId });
  const orig = await db.collection("airports").findOne({ code: schedule?.origin });
  const dest = await db.collection("airports").findOne({ code: schedule?.dest });

  return Response.json({
    ref: booking?.ref,
    price: booking?.price,
    flightNo: schedule?.flightNo,
    depDate: schedule?.depDate,
    arrDate: schedule?.arrDate,
    orig: orig?.name,
    dest: dest?.name,
    origTz: orig?.tz,
    destTz: dest?.tz,
    firstname: passenger?.firstname,
    lastname: passenger?.lastname,
    email: passenger?.email
  });
}