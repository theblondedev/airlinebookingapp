import { connectDB } from "@/app/lib/mongodb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");


  if (!email) {
    return Response.json({ message: "Email is required." }, { status: 400 });
  }

  const db = await connectDB();
  //  search by email could do reference but ran out of time
  const passenger = await db.collection("passengers").findOne({ email });


  if (!passenger) {
    return Response.json([], { status: 200 });
  }
  // search bookings and details
  const bookings = await db.collection("bookings")
    .find({ passengerId: passenger._id })
    .toArray();


  const results = await Promise.all(bookings.map(async (booking) => {
    const schedule = await db.collection("schedules").findOne({ _id: booking.scheduleId });
    const orig = await db.collection("airports").findOne({ code: schedule?.origin });
    const dest = await db.collection("airports").findOne({ code: schedule?.dest });

    return {
      ref: booking.ref,
      status: booking.status,
      price: booking.price,
      flightNo: schedule?.flightNo,
      depDate: schedule?.depDate,
      arrDate: schedule?.arrDate,
      orig: orig?.name,
      dest: dest?.name,
      origTz: orig?.tz,
      destTz: dest?.tz,
    };
    }));


  return Response.json(results);
}