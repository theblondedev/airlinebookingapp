"use client";
import { useRouter } from "next/navigation";
import { Button } from "react-bootstrap";


type Props = {
  passengerId: string;
  scheduleId: string;
  price: number;
};

export default function BookButton({
  passengerId,
  scheduleId,
    price
}: Props) {
 const router = useRouter();
  async function createBooking() {

        const res = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
          body: JSON.stringify({
            passengerId,
            scheduleId,
            seat: "3A",
            price
      })
    });

    const data = await res.json();
    router.push(`/bookingconfirmation?id=${data.insertedId}`);
    console.log(data);
    alert("Booking confirmed!");
  }

  return (
        <Button
          onClick={createBooking}
          style={{
            backgroundColor: "#007a6e",
            border: "none",
            padding: "12px 40px",
            fontSize: "1rem",
            borderRadius: "8px"
          }}
        >
      Book Flight
    </Button>
  );
}