import { ObjectId } from "mongodb";
import { connectDB } from "@/app/lib/mongodb";

interface EntryType {
    _id: ObjectId,
    flight_no: string,
    depDate: Date,
    arrDate: Date,
    seats_avail: boolean
      bookings_count: number;
  seats: number;
  price: number
}

async function getDate(params: URLSearchParams, keyw: string, defv: string) {
    const dateStr = params.get(keyw);
        if (dateStr) {
        return new Date(dateStr);
    }
    else {
        return new Date(defv);
    }}


export async function GET(request: Request) {
    const params = new URL(request.url).searchParams;

    const orig = params.get("orig");
    const dest = params.get("dest");
    const dt1 = await getDate(params, "date1", "2026-01-01");
    const dt2 = await getDate(params, "date2", "2026-01-01");
    const mydb = await connectDB();
    // airport lookup
    const origDoc = await mydb.collection("airports").findOne({ code: orig });
    const destDoc = await mydb.collection("airports").findOne({ code: dest });

    // search query for schedules
    const query = {
        origin: orig,
        dest: dest,
        depDate: {
            $gt: dt1,
            $lt: dt2
        }
    };

    const schedules = await mydb.collection("schedules").find(query).toArray();

    const entries = [];
    for (const doc of schedules) {
          const avail = doc.bookings.length < doc.seats;

        const entry: EntryType = {
            _id: doc._id,
            flight_no: doc.flightNo,
            depDate: doc.depDate,
            arrDate: doc.arrDate,
             bookings_count: doc.bookings.length,
            seats: doc.seats,
            seats_avail: avail,
            price: doc.price
        }
        entries.push(entry);
     }

    const dates = { from: dt1, to: dt2 };

    const response = {
        orig: origDoc,
        dest: destDoc,
        date_search: dates,
        entries: entries}
    return Response.json(response);
}