"use client";
import { ChangeEvent, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Container, Card, Button, Navbar, Nav } from "react-bootstrap";
import BookButton from "@/components/BookButton";
import FlightOption from "@/components/FlightOption";
import { Suspense } from "react";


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

interface FlightData {
  orig: { _id: string; name: string; code: string; region: string; tz: string };
  dest: { _id: string; name: string; code: string; region: string; tz: string };
  date_search: { from: string; to: string };
  entries: FlightEntry[];
}

interface Passenger {
  _id: string;
  title: string;
  firstname: string;
  lastname: string;
}



function BookingPage() {
  const searchParams = useSearchParams();
  const orig = searchParams.get("orig") ?? "";
  const dest = searchParams.get("dest") ?? "";
  const date1 = searchParams.get("date1") ?? "";
  const date2 = searchParams.get("date2") ?? "";

  const [data, setData] = useState<FlightData | null>(null);
  const [loading, setLoading] = useState(true);
  const [flight, setFlight] = useState("");
  const [passenger, setPassenger] = useState<Passenger | null>(null);

  // search passenger api and load
  useEffect(() => {
    const uri = `/api/schedules/search?orig=${orig}&dest=${dest}&date1=${date1}&date2=${date2}`;
    fetch(uri)
      .then(res => res.json())
      .then(json => setData(json))
      .finally(() => setLoading(false));

    fetch("/api/passengers")
      .then(res => res.json())
      .then((data: Passenger[]) => {
        const random = data[Math.floor(Math.random() * data.length)];
        setPassenger(random);
      });
  }, []);

  if (loading) return <p className="p-5">Loading flights...</p>;
  if (!data) return <p className="p-5">No flights found.</p>;

  return (
     <div>
      {/* main page */}
      <Navbar style={{ backgroundColor: "#003060" }} variant="dark" expand="lg" className="px-4">
        <Navbar.Brand href="/" style={{ color: "white", fontWeight: "bold", fontSize: "1.5rem" }}>
          ✈ FlyNZ
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link href="/" style={{ color: "white" }}>Search Flights</Nav.Link>
            <Nav.Link href="/my-bookings" style={{ color: "white" }}>My Bookings</Nav.Link>
            <Nav.Link href="/cancel" style={{ color: "white" }}>Cancel Booking</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      {/* header */}
      <div style={{ backgroundColor: "#003060", padding: "40px 20px", color: "white" }}>
        <Container>
          <h2 style={{ fontWeight: "bold" }}>Available Flights</h2>
          <p style={{ opacity: 0.8, margin: 0 }}>
            {orig} → {dest}
          </p>
        </Container>

      </div>



      <Container className="my-5">

        {/* react cart */}
        <Card className="shadow-sm mb-4" style={{ borderRadius: "12px", border: "none" }}>
          <Card.Body className="p-4">
            <p style={{ margin: 0, color: "#003060" }}>
              <b>Passenger:</b> {passenger?.title} {passenger?.firstname} {passenger?.lastname}
            </p>
          </Card.Body>
        </Card>

        {/* react ard*/}
        {loading && <p style={{ color: "#003060" }}>Loading flights...</p>}

        {!loading && data?.entries.length === 0 && (
          <Card className="shadow-sm" style={{ borderRadius: "12px", border: "none" }}>
            <Card.Body className="p-4 text-center">
              <p style={{ color: "#666", margin: 0 }}>No flights found for these dates</p>
            </Card.Body>
          </Card>
        )}

        {data?.entries.map((item) => (

          <Card
            key={item._id}
            className="shadow-sm mb-3"
            style={{
              borderRadius: "12px",
              border: flight === item._id ? "2px solid #007a6e" : "none",
              cursor: item.seats_avail ? "pointer" : "not-allowed",
              opacity: item.seats_avail ? 1 : 0.5

          }}

            onClick={() => item.seats_avail && setFlight(item._id)}
          >


          <Card.Body className="p-4">
  <div className="d-flex justify-content-between align-items-center">

    <div>
    <div className="d-flex align-items-center gap-3 mb-2">
  <div className="text-center">
    <p style={{ color: "#666", fontSize: "0.75rem", margin: 0 }}>
      {new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium", timeZone: data.orig?.tz ?? "UTC"
      }).format(new Date(item.depDate))}
    </p>
    <p style={{ color: "#003060", fontWeight: "bold", fontSize: "1.2rem", margin: 0 }}>
      {new Intl.DateTimeFormat("en-US", {
        timeStyle: "short", timeZone: data.orig?.tz ?? "UTC"
      }).format(new Date(item.depDate))}
    </p>

    <p style={{ color: "#666", fontSize: "0.8rem", margin: 0 }}>{data.orig?.code}</p>
  </div>

  <div style={{ color: "#003060", fontSize: "1.2rem" }}>→</div>

  <div className="text-center">
    <p style={{ color: "#666", fontSize: "0.75rem", margin: 0 }}>
      {new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium", timeZone: data.dest?.tz ?? "UTC"
      }).format(new Date(item.arrDate))}
    </p>
    <p style={{ color: "#003060", fontWeight: "bold", fontSize: "1.2rem", margin: 0 }}>
      {new Intl.DateTimeFormat("en-US", {
        timeStyle: "short", timeZone: data.dest?.tz ?? "UTC"
      }).format(new Date(item.arrDate))}
    </p>
    <p style={{ color: "#666", fontSize: "0.8rem", margin: 0 }}>{data.dest?.code}</p>
  </div>

</div>


      {/* flight number and duration */}
      <div className="d-flex gap-3" style={{ fontSize: "0.85rem", color: "#666" }}>
        <span><b style={{ color: "#003060" }}>Flight:</b> {item.flight_no}</span>
        <span>|</span>

        <span><b style={{ color: "#003060" }}>Duration:</b> {(() => {
          const diff = new Date(item.arrDate).getTime() - new Date(item.depDate).getTime();
          const hours = Math.floor(diff / 1000 / 60 / 60);
          const mins = Math.floor((diff / 1000 / 60) % 60);
          return `${hours}h ${mins}m`;
        })()}</span>

        <span>|</span>
        <span><b style={{ color: "#003060" }}>Seats:</b> {item.seats - item.bookings_count} remaining</span>
      </div>
    </div>


    {/* price */}
    <div className="text-end">
      <h4 style={{ color: "#007a6e", fontWeight: "bold", margin: 0 }}>${item.price}</h4>
      <p style={{ color: "#666", margin: 0, fontSize: "0.8rem" }}>per person</p>
      {flight === item._id && (
        <p style={{ color: "#007a6e", fontSize: "0.8rem", margin: 0 }}>✓ Selected</p>
      )}

    </div>

  </div>
</Card.Body>
          </Card>
        ))}

        {/* Book Button */}
        {flight && (
          <div className="mt-4">
            <BookButton
              passengerId={passenger?._id ?? ""}
              scheduleId={flight}
              price={data?.entries.find(e => e._id === flight)?.price ?? 0}
            />
          </div>
        )}
      </Container>
    </div>
  );
}
export default function Page() {
  return (
    <Suspense fallback={<p className="p-5">Loading...</p>}>
      <BookingPage />
    </Suspense>
  );
}