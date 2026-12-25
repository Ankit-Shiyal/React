import { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  Image,
  Row,
  Spinner,
} from "react-bootstrap";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { trips } from "../../data/trip";
import { authContext } from "../../context/AuthContext";
import { db } from "../../config/firebase";
import { formatPrice, getDifficultyVariant } from "../../utils/format";

const BookNow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(authContext);

  const trip = trips.find((t) => t.id === Number(id));

  const [formData, setFormData] = useState({
    fullName: user?.displayName || "",
    email: user?.email || "",
    phone: "",
    travelDate: "",
    travelers: 1,
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmedBookingId, setConfirmedBookingId] = useState("");

  if (!trip) {
    return (
      <Container className="py-5 text-center">
        <Card className="hh-section-card p-5 mx-auto" style={{ maxWidth: "520px" }}>
          <h3 className="fw-bold mb-2">Trip Not Found</h3>
          <p className="text-muted mb-4">
            Unable to load booking details for this trip.
          </p>
          <div>
            <Button
              as={Link}
              to="/trips"
              className="btn-hh-primary rounded-pill px-4"
            >
              Browse Trips
            </Button>
          </div>
        </Card>
      </Container>
    );
  }

  const travelersCount = Math.max(1, Math.min(20, Number(formData.travelers) || 1));
  const totalPrice = trip.price * travelersCount;
  const today = new Date().toISOString().split("T")[0];

  const handleChange = (field, e) => {
    setError("");
    const value = field === "travelers" ? e.target.value : e.target.value;
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const bookingData = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        travelDate: formData.travelDate,
        travelers: travelersCount,
        message: formData.message.trim(),
        tripId: trip.id,
        tripName: trip.name,
        tripImage: trip.image,
        destination: trip.destination,
        duration: trip.duration,
        pricePerPerson: trip.price,
        totalPrice,
        userId: user.uid,
        status: "Confirmed",
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "bookings"), bookingData);
      setConfirmedBookingId(docRef.id);
    } catch (err) {
      console.error("Booking Error:", err);
      setError("Failed to save your booking. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedBookingId) {
    return (
      <Container className="py-5">
        <Card className="hh-section-card p-4 p-md-5 mx-auto text-center" style={{ maxWidth: "600px" }}>
          <div
            className="rounded-circle bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center mx-auto mb-3"
            style={{ width: 72, height: 72, fontSize: "2rem" }}
          >
            ✓
          </div>
          <h2 className="fw-bold mb-2">Booking Confirmed!</h2>
          <p className="text-muted mb-4">
            Your trip to <strong>{trip.destination}</strong> ({trip.name}) is
            confirmed for <strong>{travelersCount}</strong>{" "}
            {travelersCount === 1 ? "traveler" : "travelers"}.
          </p>

          <div className="bg-light rounded-4 p-3 text-start mb-4 small">
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Booking ID</span>
              <span className="fw-semibold font-monospace">
                {confirmedBookingId.slice(0, 10).toUpperCase()}
              </span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Travel Date</span>
              <span className="fw-semibold">{formData.travelDate}</span>
            </div>
            <div className="d-flex justify-content-between">
              <span className="text-muted">Total Amount</span>
              <span className="fw-bold text-hh-primary">
                {formatPrice(totalPrice)}
              </span>
            </div>
          </div>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Button
              as={Link}
              to="/my-bookings"
              className="btn-hh-primary rounded-pill px-4"
            >
              View My Bookings
            </Button>
            <Button
              as={Link}
              to="/trips"
              className="btn-hh-outline rounded-pill px-4"
            >
              Explore More Trips
            </Button>
          </div>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="py-4 py-md-5 hh-animate-in">
      <Button
        variant="link"
        className="text-decoration-none text-muted fw-semibold px-0 mb-3"
        onClick={() => navigate(`/trips/${trip.id}`)}
      >
        ← Back to trip details
      </Button>

      <h1 className="fw-bold mb-1">Confirm Your Booking</h1>
      <p className="text-muted mb-4">
        Complete the traveler details below to reserve your seat.
      </p>

      <Row className="g-4 align-items-start">
        <Col lg={7}>
          <Card className="hh-section-card p-4">
            <h4 className="fw-bold mb-3">Traveler Information</h4>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Floating>
                    <Form.Control
                      id="bookFullName"
                      type="text"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) => handleChange("fullName", e)}
                      required
                    />
                    <label htmlFor="bookFullName">Full Name</label>
                  </Form.Floating>
                </Col>

                <Col md={6}>
                  <Form.Floating>
                    <Form.Control
                      id="bookEmail"
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e)}
                      required
                    />
                    <label htmlFor="bookEmail">Email Address</label>
                  </Form.Floating>
                </Col>

                <Col md={6}>
                  <Form.Floating>
                    <Form.Control
                      id="bookPhone"
                      type="tel"
                      placeholder="Mobile Number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e)}
                      required
                    />
                    <label htmlFor="bookPhone">Mobile Number (10 digits)</label>
                  </Form.Floating>
                </Col>

                <Col md={6}>
                  <Form.Floating>
                    <Form.Control
                      id="bookDate"
                      type="date"
                      min={today}
                      placeholder="Travel Date"
                      value={formData.travelDate}
                      onChange={(e) => handleChange("travelDate", e)}
                      required
                    />
                    <label htmlFor="bookDate">Travel Date</label>
                  </Form.Floating>
                </Col>

                <Col md={12}>
                  <Form.Floating>
                    <Form.Control
                      id="bookTravelers"
                      type="number"
                      placeholder="Number of Travelers"
                      min="1"
                      max="20"
                      value={formData.travelers}
                      onChange={(e) => handleChange("travelers", e)}
                      required
                    />
                    <label htmlFor="bookTravelers">Number of Travelers</label>
                  </Form.Floating>
                </Col>

                <Col md={12}>
                  <Form.Floating>
                    <Form.Control
                      id="bookMessage"
                      as="textarea"
                      placeholder="Special Request"
                      style={{ height: "110px" }}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e)}
                    />
                    <label htmlFor="bookMessage">
                      Special Request (Optional)
                    </label>
                  </Form.Floating>
                </Col>
              </Row>

              <Button
                type="submit"
                size="lg"
                className="btn-hh-primary w-100 rounded-pill mt-4 py-3"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Spinner size="sm" animation="border" className="me-2" />
                    Confirming Booking...
                  </>
                ) : (
                  `Confirm Booking · ${formatPrice(totalPrice)}`
                )}
              </Button>
            </Form>
          </Card>
        </Col>

        <Col lg={5}>
          <Card className="hh-section-card p-3 p-md-4 sticky-top hh-sticky-box">
            <Image
              src={trip.image}
              alt={trip.name}
              fluid
              className="rounded-4 mb-3 w-100"
              style={{ height: "230px", objectFit: "cover" }}
            />

            <div className="d-flex flex-wrap gap-2 mb-2">
              <Badge bg="light" text="dark" className="border fw-semibold">
                {trip.duration}
              </Badge>
              <Badge bg={getDifficultyVariant(trip.difficulty)}>
                {trip.difficulty}
              </Badge>
              <Badge bg="dark">★ {trip.rating}</Badge>
            </div>

            <h4 className="fw-bold mb-1">{trip.name}</h4>
            <p className="text-muted mb-3">{trip.destination}</p>

            <hr />

            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Price per person</span>
              <span className="fw-semibold">{formatPrice(trip.price)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Travelers</span>
              <span className="fw-semibold">{travelersCount}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between align-items-center">
              <span className="fw-bold fs-5">Total Payable</span>
              <span className="fw-bold fs-4 text-hh-primary">
                {formatPrice(totalPrice)}
              </span>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default BookNow;
