"use client";
import { Suspense, useEffect, useState } from "react";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

interface BookingDetails {
  ref: string;
  price: number;
  flightNo: string;
  depDate: string;
  arrDate: string;
  orig: string;
  dest: string;
  origTz: string;
  destTz: string;
  firstname: string;
  lastname: string;
  email: string;
}
function BookingConfirmation() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [booking, setBooking] = useState<BookingDetails | null>(null);



  useEffect(() => {
    if (id) {
      fetch(`/api/bookings/${id}`)
        .then(res => res.json())
        .then(data => setBooking(data));
    }
  }, [id]);


  if (!booking) return <p className="p-5">Loading confirmation...</p>;
  const formatDate = (date: string, tz: string) =>
    new Intl.DateTimeFormat("en-US", {
       dateStyle: "full", timeStyle: "medium", timeZone: tz
    }).format(new Date(date));



  return (
    <div>
      <main className="p-5 bg-[var(--deep-blue)] text-white">Booking Confirmed!</main>
      <div className="p-5">
        <h2><b>Booking Reference: {booking.ref}</b></h2>
        <hr /><br />
        <p><b>Passenger:</b> {booking.firstname} {booking.lastname}</p>
        <p><b>Email:</b> {booking.email}</p>
        <br />

        <p><b>Flight:</b> {booking.flightNo}</p>
        <p><b>From:</b> {booking.orig}</p>
        <p><b>To:</b> {booking.dest}</p>
        <br />

        <p><b>Departure:</b> {formatDate(booking.depDate, booking.origTz)}</p>
        <p><b>Arrival:</b> {formatDate(booking.arrDate, booking.destTz)}</p>
        <br />
        <p><b>Price:</b> ${booking.price}</p>
    <br />
<div className="flex gap-3 flex-wrap">
  <Link href="/">

    <button className="bg-[var(--deep-blue)] text-white px-4 py-2 rounded">
      Back to Home
    </button>
  </Link>
<a href={`/my-bookings?ref=${booking.ref}`}>
    <button className="bg-[var(--deep-blue)] text-white px-4 py-2 rounded">
      Manage Booking
    </button>
  </a>

<Link href="/">
    <button className="bg-[var(--deep-blue)] text-white px-4 py-2 rounded">
      Book Another Flight
      </button>

  </Link>
  <button
    className="bg-gray-200 text-gray-800 px-4 py-2 rounded"
    onClick={() => window.print()}
  >
    Print / Save as PDF
    </button>
      </div>
    </div>
       </div>
  );
}
export default function Page() {
  return (
    <Suspense fallback={<p className="p-5">Loading confirmation...</p>}>
      <BookingConfirmation />
    </Suspense>
  );
}