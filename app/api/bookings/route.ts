import { connectDB } from "@/app/lib/mongodb";
import { ObjectId, Document as MongoDocument } from "mongodb";

export async function POST(request: Request) {

  const body = await request.json();

  const db = await connectDB();

  const booking = {
    passengerId: new ObjectId(body.passengerId),
    scheduleId: new ObjectId(body.scheduleId),
    seat: body.seat,
      price: body.price,
    status: "CONFIRMED",
    bookingDate: new Date(),
      ref: Math.random().toString(36).substring(2, 10).toUpperCase()

  };

    const result = await db.collection("bookings").insertOne(booking);

 await db.collection("schedules").updateOne(
    { _id: new ObjectId(body.scheduleId) },
{ $push: { bookings: result.insertedId } as MongoDocument }  );

  return Response.json(result);
}