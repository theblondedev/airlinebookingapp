
import { ChangeEvent } from "react";

interface FlightEntry {
  _id: string;
  flight_no: string;
  depDate: string;
  arrDate: string;
  seats_avail: boolean;
   bookings_count: number;
  seats: number;
  price: number;
}

type Props = {
  entry: FlightEntry;
  tz: string;
  onChange: (value: string) => void;
};

export default function FlightOption({ entry, tz, onChange }: Props) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value);
  const remaining = entry.seats - entry.bookings_count;

  const seatsMsg = entry.seats_avail ? `${remaining} seats remaining` : "No Seats Available";
  const depDate = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full", timeStyle: "medium", timeZone: tz,
  }).format(new Date(entry.depDate));

  return (
    <div>
      <label>
        <input type="radio" name="flightchoice" value={entry._id}
          disabled={!entry.seats_avail} onChange={handleChange} />
        {" "}
        <b>Flight No:</b> {entry.flight_no} &nbsp;|&nbsp;
        <b>Departs:</b> {depDate} &nbsp;|&nbsp;
        <b>Price:</b> ${entry.price} &nbsp;|&nbsp;
        <b>Seats:</b> {seatsMsg}
      </label>
      <br />
    </div>
  );
}