import { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Accordion,
  Alert,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Col,
  Container,
  Form,
  ListGroup,
  Modal,
  Row,
  Spinner,
} from "react-bootstrap";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { authContext } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { db } from "../../config/firebase";
import { trips } from "../../data/trip";
import { formatPrice, getDifficultyVariant } from "../../utils/format";
import WishlistButton from "../ui/WishlistButton";

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(authContext);
  const { showToast } = useToast();

  const trip = trips.find((t) => t.id === Number(id));

  const [showInquiry, setShowInquiry] = useState(false);
  const [inquiryData, setInquiryData] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
    phone: "",
    message: "",
  });
  const [inquiryStatus, setInquiryStatus] = useState({
    submitting: false,
    success: false,
    error: "",
  });

  if (!trip) {
    return (
      <Container className="py-5 text-center hh-animate-in">
        <Card className="hh-section-card p-5 mx-auto" style={{ maxWidth: "520px" }}>
          <h2 className="fw-bold mb-2">Trip Not Found</h2>
          <p className="text-muted mb-4">
            We couldn&apos;t find the trip you&apos;re looking for. It may have been
            removed or the link is incorrect.
          </p>
          <div>
            <Button
              className="btn-hh-primary rounded-pill px-4"
              onClick={() => navigate("/trips")}
            >
              Browse All Trips
            </Button>
          </div>
        </Card>
      </Container>
    );
  }

  const relatedTrips = trips
    .filter((t) => t.id !== trip.id)
    .sort((a, b) => {
      const aMatch = a.difficulty === trip.difficulty ? 1 : 0;
      const bMatch = b.difficulty === trip.difficulty ? 1 : 0;
      if (bMatch !== aMatch) return bMatch - aMatch;
      return b.rating - a.rating;
    })
    .slice(0, 3);

  const handleBookNow = () => {
    if (user) {
      navigate(`/book-now/${trip.id}`);
    } else {
      navigate("/auth", { state: { from: `/book-now/${trip.id}` } });
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Trip link copied to clipboard!", "success");
    } catch {
      showToast("Could not copy link automatically.", "warning");
    }
  };

  const handleOpenInquiry = () => {
    setInquiryData({
      name: user?.displayName || "",
      email: user?.email || "",
      phone: "",
      message: "",
    });
    setInquiryStatus({ submitting: false, success: false, error: "" });
    setShowInquiry(true);
  };

  const handleInquiryChange = (field, e) => {
    setInquiryData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setInquiryStatus({ submitting: true, success: false, error: "" });

    try {
      await addDoc(collection(db, "inquiries"), {
        name: inquiryData.name.trim(),
        email: inquiryData.email.trim(),
        phone: inquiryData.phone.trim(),
        message: inquiryData.message.trim(),
        tripId: trip.id,
        tripName: trip.name,
        userId: user?.uid || null,
        createdAt: serverTimestamp(),
      });

      setInquiryStatus({ submitting: false, success: true, error: "" });
      setInquiryData((prev) => ({ ...prev, phone: "", message: "" }));
      showToast("Inquiry submitted successfully!", "success");
    } catch (error) {
      console.error("Inquiry error:", error);
      setInquiryStatus({
        submitting: false,
        success: false,
        error: "Could not send inquiry right now. Please try again.",
      });
    }
  };

  return (
    <Container className="py-4 hh-animate-in">
      <Breadcrumb className="mb-3 small">
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
          Home
        </Breadcrumb.Item>
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/trips" }}>
          Trips
        </Breadcrumb.Item>
        <Breadcrumb.Item active>{trip.name}</Breadcrumb.Item>
      </Breadcrumb>

      {/* Hero Image */}
      <div className="hh-detail-hero mb-4">
        <img src={trip.image} alt={trip.name} />

        <div className="hh-detail-actions">
          <button
            type="button"
            className="hh-heart-btn position-static"
            onClick={handleShare}
            title="Copy trip link"
            aria-label="Share trip link"
          >
            <svg
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
              />
            </svg>
          </button>
          <WishlistButton
            tripId={trip.id}
            tripName={trip.name}
            className="position-static"
          />
        </div>

        <div className="hh-detail-hero-overlay">
          <div className="d-flex flex-wrap gap-2 mb-2">
            <Badge
              bg="light"
              text="dark"
              className="rounded-pill px-3 py-2 fw-semibold"
            >
              {trip.duration}
            </Badge>
            <Badge
              bg={getDifficultyVariant(trip.difficulty)}
              className="rounded-pill px-3 py-2 fw-semibold"
            >
              {trip.difficulty}
            </Badge>
            <Badge bg="dark" className="rounded-pill px-3 py-2 fw-semibold">
              ★ {trip.rating} / 5
            </Badge>
          </div>
          <h1 className="fw-bold display-6 mb-1">{trip.name}</h1>
          <p className="fs-5 text-white-50 mb-0">{trip.destination}</p>
        </div>
      </div>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="hh-section-card p-4 mb-4">
            <h4 className="fw-bold mb-2">Overview</h4>
            <p className="text-secondary mb-0 fs-6 lh-base">{trip.overview}</p>
          </Card>

          <Card className="hh-section-card p-4 mb-4">
            <h4 className="fw-bold mb-3">Trip Highlights</h4>
            <Row xs={1} sm={2} className="g-2">
              {trip.highlights.map((item, idx) => (
                <Col key={idx}>
                  <div className="d-flex align-items-center gap-2 p-2 px-3 rounded-3 bg-light">
                    <span className="text-hh-primary fw-bold">✦</span>
                    <span className="fw-medium">{item}</span>
                  </div>
                </Col>
              ))}
            </Row>
          </Card>

          <Card className="hh-section-card p-4 mb-4">
            <h4 className="fw-bold mb-3">Day-by-Day Itinerary</h4>
            <Accordion defaultActiveKey="0" flush>
              {trip.itinerary.map((dayItem, index) => (
                <Accordion.Item
                  eventKey={String(index)}
                  key={dayItem.day ?? index}
                >
                  <Accordion.Header>
                    <span className="badge bg-hh-soft me-2 rounded-pill">
                      Day {dayItem.day ?? index + 1}
                    </span>
                    <span className="fw-semibold">{dayItem.title}</span>
                  </Accordion.Header>
                  <Accordion.Body className="text-secondary">
                    {dayItem.description}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </Card>

          <Row className="g-4 mb-4">
            <Col md={6}>
              <Card className="hh-section-card p-4 h-100">
                <h5 className="fw-bold mb-3 text-success">Inclusions</h5>
                <ListGroup variant="flush">
                  {trip.inclusions.map((item, idx) => (
                    <ListGroup.Item
                      key={idx}
                      className="px-0 border-0 py-1 d-flex align-items-center gap-2"
                    >
                      <span>✅</span>
                      <span>{item}</span>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="hh-section-card p-4 h-100">
                <h5 className="fw-bold mb-3 text-danger">Exclusions</h5>
                <ListGroup variant="flush">
                  {trip.exclusions.map((item, idx) => (
                    <ListGroup.Item
                      key={idx}
                      className="px-0 border-0 py-1 d-flex align-items-center gap-2"
                    >
                      <span>❌</span>
                      <span>{item}</span>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>
          </Row>

          <Card className="hh-section-card p-4">
            <h5 className="fw-bold mb-2">Best Time to Visit</h5>
            <p className="text-secondary mb-0">{trip.bestTimeToVisit}</p>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="hh-section-card p-4 sticky-top hh-sticky-box">
            <span className="text-muted small fw-semibold text-uppercase">
              Starting from
            </span>
            <div className="d-flex align-items-baseline gap-1 mt-1 mb-2">
              <h2 className="fw-bold text-hh-primary mb-0">
                {formatPrice(trip.price)}
              </h2>
              <span className="text-muted">/ person</span>
            </div>

            <div className="d-flex flex-wrap gap-2 mb-3">
              <Badge bg="light" text="dark" className="border fw-semibold px-2 py-1">
                {trip.duration}
              </Badge>
              <Badge bg={getDifficultyVariant(trip.difficulty)} className="px-2 py-1">
                {trip.difficulty}
              </Badge>
            </div>

            <hr />

            <div className="d-grid gap-2">
              <Button
                size="lg"
                className="btn-hh-primary rounded-pill"
                onClick={handleBookNow}
              >
                Book Now
              </Button>
              <Button
                size="lg"
                className="btn-hh-outline rounded-pill"
                onClick={handleOpenInquiry}
              >
                Send Inquiry
              </Button>
            </div>

            {!user && (
              <p className="small text-muted text-center mt-3 mb-0">
                Please login to confirm your booking.
              </p>
            )}

            <div className="mt-4 pt-3 border-top small text-muted d-flex flex-column gap-2">
              <div>✓ Free date reschedule up to 7 days prior</div>
              <div>✓ Verified hotels & guided sightseeing</div>
              <div>✓ 24/7 travel assistance during your trip</div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Related Trips */}
      <section className="mt-5 pt-4 border-top">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <span className="badge bg-hh-soft rounded-pill px-3 py-2 mb-2 fw-semibold">
              You Might Also Like
            </span>
            <h3 className="fw-bold mb-0">Similar Trips</h3>
          </div>
          <Button
            as={Link}
            to="/trips"
            variant="link"
            className="text-hh-primary text-decoration-none fw-semibold p-0"
          >
            View all →
          </Button>
        </div>

        <Row xs={1} md={3} className="g-4">
          {relatedTrips.map((t) => (
            <Col key={t.id}>
              <Card className="hh-trip-card">
                <div className="hh-trip-img-wrap">
                  <img src={t.image} alt={t.name} loading="lazy" />
                  <Badge
                    bg={getDifficultyVariant(t.difficulty)}
                    className="hh-difficulty-pill"
                  >
                    {t.difficulty}
                  </Badge>
                  <WishlistButton tripId={t.id} tripName={t.name} />
                  <span className="hh-rating-pill">★ {t.rating}</span>
                </div>
                <Card.Body className="d-flex flex-column p-3">
                  <div className="small text-muted mb-1">{t.destination}</div>
                  <Card.Title className="fw-bold fs-6 mb-2">{t.name}</Card.Title>
                  <div className="mt-auto d-flex justify-content-between align-items-center pt-2 border-top">
                    <div>
                      <div className="fw-bold text-hh-primary">
                        {formatPrice(t.price)}
                      </div>
                      <small className="text-muted">{t.duration}</small>
                    </div>
                    <Button
                      size="sm"
                      className="btn-hh-primary rounded-pill px-3"
                      onClick={() => navigate(`/trips/${t.id}`)}
                    >
                      View
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* Inquiry Modal */}
      <Modal show={showInquiry} onHide={() => setShowInquiry(false)} centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold">Inquire About This Trip</Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-2">
          <p className="text-muted small mb-3">{trip.name}</p>

          {inquiryStatus.success && (
            <Alert variant="success">
              Inquiry sent! Our travel team will get back to you soon.
            </Alert>
          )}
          {inquiryStatus.error && (
            <Alert variant="danger">{inquiryStatus.error}</Alert>
          )}

          <Form onSubmit={handleInquirySubmit}>
            <Form.Group className="mb-3" controlId="inquiryName">
              <Form.Label className="fw-semibold small">Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={inquiryData.name}
                onChange={(e) => handleInquiryChange("name", e)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="inquiryEmail">
              <Form.Label className="fw-semibold small">Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={inquiryData.email}
                onChange={(e) => handleInquiryChange("email", e)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="inquiryPhone">
              <Form.Label className="fw-semibold small">Mobile Number</Form.Label>
              <Form.Control
                type="tel"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={inquiryData.phone}
                onChange={(e) => handleInquiryChange("phone", e)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="inquiryMessage">
              <Form.Label className="fw-semibold small">Your Question</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Ask about custom dates, group discounts, flights..."
                value={inquiryData.message}
                onChange={(e) => handleInquiryChange("message", e)}
                required
              />
            </Form.Group>

            <div className="d-grid">
              <Button
                type="submit"
                className="btn-hh-primary rounded-pill py-2"
                disabled={inquiryStatus.submitting}
              >
                {inquiryStatus.submitting ? (
                  <>
                    <Spinner size="sm" animation="border" className="me-2" />
                    Sending...
                  </>
                ) : (
                  "Submit Inquiry"
                )}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default TripDetails;
