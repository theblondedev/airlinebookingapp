"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Container, Form, Button, Card, Nav, Navbar } from "react-bootstrap";

interface Airport {
  _id: string;
  name: string;
  code: string;
  tz: string;
}

export default function Page() {
  const router = useRouter();
  const today = new Date().toISOString().split("T")[0];

  const [orig, setOrig] = useState("");
  const [dest, setDest] = useState("");
  const [date1, setDate1] = useState(today);
  const [date2, setDate2] = useState(today);
  const [airports, setAirports] = useState<Airport[]>([]);
  const [destinations, setDestinations] = useState<Airport[]>([]);



  // preload in  airports
  useEffect(() => {
    fetch("/api/airports")
      .then(res => res.json())
      .then(data => setAirports(data));
  }, []);


  // when origin changes fetch valid destinations for that origin - important
useEffect(() => {
  if (!orig) return;
  fetch(`/api/airports/destinations?orig=${orig}`)
    .then(res => res.json())
    .then(data => setDestinations(data));
}, [orig]);


  const handleSearch = () => {
    if (!orig || !dest) {
      alert("Please select both airports");
      return;
    }
    router.push(`/booking?orig=${orig}&dest=${dest}&date1=${date1}&date2=${date2}`);

  };



  return (
    <div>
      {/* nav*/}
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

      <div style={{
        backgroundImage: "linear-gradient(to bottom, #003060, #005a9e)",
        padding: "60px 20px 80px",
        color: "white",
        textAlign: "center"
      }}>

        <h1 style={{ fontWeight: "bold", fontSize: "2.5rem", marginBottom: "8px" }}>Where to next?</h1>
        <p style={{ fontSize: "1.1rem", opacity: 0.8, marginBottom: "40px" }}>
          Search and book flights across New Zealand and beyond
        </p>
        <Container>
          <Card className="shadow" style={{ borderRadius: "12px", border: "none" }}>
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 style={{ color: "#003060", fontWeight: "bold", margin: 0 }}>Book your trip</h5>
                <div className="d-flex gap-4">
                  <a href="/my-bookings" style={{ color: "#007a6e", fontWeight: "500", textDecoration: "none" }}>
                    Manage booking ↗
                  </a>
                  <a href="/cancel" style={{ color: "#007a6e", fontWeight: "500", textDecoration: "none" }}>
                    Cancel booking ↗
                  </a>
                </div>
              </div>

              <hr style={{ marginBottom: "20px" }} />

                <div className="d-flex align-items-end gap-3">

                    {/* dropdown */}
                <Form.Group style={{ flex: 1 }}>
                  <Form.Label style={{ fontWeight: "600", color: "#003060", fontSize: "0.85rem" }}>From</Form.Label>
                   <Form.Select
                    value={orig}
onChange={(e) => {
  setOrig(e.target.value);
  setDest("");
    setDestinations([]);

}}                    style={{ borderRadius: "8px" }}
                  >
                    <option value="">Select origin...</option>
                    {airports.map(a => (
                      <option key={a._id} value={a.code}>{a.name} ({a.code})</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <div style={{ paddingBottom: "8px", color: "#003060", fontSize: "1.2rem" }}>⇄</div>

                {/* dropdown */}
                <Form.Group style={{ flex: 1 }}>
                  <Form.Label style={{ fontWeight: "600", color: "#003060", fontSize: "0.85rem" }}>To</Form.Label>
                      <Form.Select
                    value={dest}
                            onChange={(e) => setDest(e.target.value)}
                            style={{ borderRadius: "8px" }}
                            disabled={!orig}
                  >
                    <option value="">Select destination...</option>
                    {destinations.map(a => (
                      <option key={a._id} value={a.code}>{a.name} ({a.code})</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                {/* dates*/}
                <Form.Group style={{ flex: 1 }}>
                  <Form.Label style={{ fontWeight: "600", color: "#003060", fontSize: "0.85rem" }}>Earliest Departure</Form.Label>
                    <Form.Control
                    type="date"
                    value={date1}
                    onChange={(e) => setDate1(e.target.value)}
                        style={{ borderRadius: "8px" }}
                  />
                </Form.Group>

                <Form.Group style={{ flex: 1 }}>
                     <Form.Label style={{ fontWeight: "600", color: "#003060", fontSize: "0.85rem" }}>Latest Departure</Form.Label>
                     <Form.Control
                    type="date"
                    value={date2}
                    onChange={(e) => setDate2(e.target.value)}
                    style={{ borderRadius: "8px" }}
                  />
                </Form.Group>

                <Button
                  onClick={handleSearch}
                  style={{
                    backgroundColor: "#007a6e",
                    border: "none",
                    padding: "10px 28px",
                    fontSize: "1rem",
                    borderRadius: "8px",
                    whiteSpace: "nowrap",
                    marginBottom: "1px"
                  }}
                >
                  Continue

                </Button>
              </div>

            </Card.Body>
          </Card>
        </Container>
      </div>
    </div>
  );
}