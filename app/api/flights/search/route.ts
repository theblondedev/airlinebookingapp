import { connectDB } from "@/app/lib/mongodb";

import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {

  const { searchParams } = new URL(request.url);

  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const date = searchParams.get("date");

  const db = await connectDB();
  const flights = db.collection("assignment2 collection flights");

  // dynamic query object
  const query: any = {};

  if (from) query.departure = from;
  if (to) query.arrival = to;
  if (date) query.date = date;

  const results = await flights
    .find(query)
    .sort({ price: 1 })
    .toArray();

  return Response.json(results);
}