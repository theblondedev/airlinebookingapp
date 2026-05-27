"use client";
import { useState } from "react";
import Link from "next/link";
import { Container, Card, Form, Button, Navbar, Nav, Badge } from "react-bootstrap";


interface BookingDetails {
  ref: string;
  status: string;
  price: number;
  flightNo: string;
  depDate: string;
  arrDate: string;

  orig: string;
  dest: string;
  origTz: string;
  destTz: string;
}

export default function MyBookingsPage() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState<BookingDetails[]>([]);

  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!email) {
      alert("Please enter your email address in");
       return;}

    const res = await fetch(`/api/bookings/passengers?email=${encodeURIComponent(email)}`);
    const data = await res.json();

    setBookings(data);
    setSearched(true);};


const handleCancel = async (ref: string) => {
    if (!confirm("are you sure you want to cancel this booking?")) return;

    const res = await fetch(`/api/bookings/cancel?ref=${ref}`, { method: "PATCH" });
    if (res.ok) {
       setBookings(prev => prev.map(b => b.ref === ref ? { ...b, status: "cancelled" } : b));
    } else {
      alert("Failed to cancel booking. Please try again ");
    }};
  const formatDate = (date: string, tz: string) =>
    new Intl.DateTimeFormat("en-US", {

      dateStyle: "full", timeStyle: "medium", timeZone: tz
         }).format(new Date(date));


  return (
    <div>
      {/* main page nav bar */}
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


      <div style={{ backgroundColor: "#003060", padding: "40px 20px", color: "white" }}>
        <Container>
          <h2 style={{ fontWeight: "bold" }}>My Bookings</h2>

          <p style={{ opacity: 0.8, margin: 0 }}>View and manage your flight bookings</p>
        </Container>
      </div>

      <Container className="my-5">

        {/* link back to home and pages */}
        <div className="d-flex gap-3 flex-wrap mb-4">
          <Link href="/">
            <Button variant="outline-secondary">← Back to Home</Button>
          </Link>
          <Link href="/">
            <Button style={{ backgroundColor: "#007a6e", border: "none" }}>Book Another Flight</Button>
          </Link>
          <Button variant="outline-secondary" onClick={() => window.print()}>
            Print / Save as PDF
          </Button>
        </div>

        {/* search bar for bookings*/}
        <Card className="shadow-sm mb-4" style={{ borderRadius: "12px", border: "none" }}>
          <Card.Body className="p-4">
            <h5 style={{ color: "#003060", fontWeight: "bold", marginBottom: "4px" }}>Find Your Booking</h5>
            <p style={{ color: "#666", marginBottom: "16px" }}>
               Enter the email address you used when booking to view your flights
            </p>
            <div className="d-flex gap-3 align-items-end" style={{ maxWidth: "500px" }}>

              <Form.Group style={{ flex: 1 }}>
                <Form.Label style={{ fontWeight: "600", color: "#003060", fontSize: "0.85rem" }}>
                  Email Address
                </Form.Label>
                <Form.Control
                  type="email"
                  value={email}
                  placeholder="e.g. sarsha.bryant@gmail.com"
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  style={{ borderRadius: "8px" }}
                />

              </Form.Group>
              <Button
                onClick={handleSearch}

                style={{ backgroundColor: "#003060", border: "none", borderRadius: "8px", whiteSpace: "nowrap" }}
              >
                Find Bookings
              </Button>
            </div>
          </Card.Body> </Card>
        {searched && bookings.length === 0 && (
          <p style={{ color: "#666" }}>No bookings found for this email address.</p>
        )}

        {/* react card */}
        {bookings.map((booking) => (
          <Card key={booking.ref} className="shadow-sm mb-3" style={{ borderRadius: "12px", border: "none" }}>
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <p style={{ margin: 0, fontWeight: "bold", color: "#003060" }}>
                    Ref: {booking.ref}
                  </p>

                  <p style={{ margin: 0, color: "#666", fontSize: "0.85rem" }}>
                    Flight: {booking.flightNo}
                  </p>
                </div>
                <Badge bg={booking.status === "cancelled" ? "danger" : "success"}>
                  {booking.status}
                </Badge>
              </div>

              <hr />

              <p><b style={{ color: "#003060" }}>From:</b> {booking.orig} → <b style={{ color: "#003060" }}>To:</b> {booking.dest}</p>
              <p><b style={{ color: "#003060" }}>Departure:</b> {formatDate(booking.depDate, booking.origTz)}</p>
              <p><b style={{ color: "#003060" }}>Arrival:</b> {formatDate(booking.arrDate, booking.destTz)}</p>
              <p><b style={{ color: "#003060" }}>Price:</b> ${booking.price}</p>


              {booking.status !== "cancelled" && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleCancel(booking.ref)}
                  style={{ borderRadius: "8px" }}
                >
                  Cancel Booking
                    </Button>
              )}
            </Card.Body>
          </Card>))}

      </Container>
        </div>
  );}