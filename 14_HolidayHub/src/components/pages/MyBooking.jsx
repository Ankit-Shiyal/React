import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Modal,
  Row,
  Spinner,
} from "react-bootstrap";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { authContext } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { db } from "../../config/firebase";
import { trips } from "../../data/trip";
import { formatBookingDate, formatPrice } from "../../utils/format";

const MyBooking = () => {
  const { user } = useContext(authContext);
  const { showToast } = useToast();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelTarget, setCancelTarget] = useState(null);
  const [receiptTarget, setReceiptTarget] = useState(null);
  const [canceling, setCanceling] = useState(false);

  useEffect(() => {
    let ignore = false;

    const fetchBookings = async () => {
      if (!user) {
        setBookings([]);
        setLoading(false);
        return;
      }

      setBookings([]);
      setLoading(true);
      setError("");

      try {
        const q = query(
          collection(db, "bookings"),
          where("userId", "==", user.uid)
        );
        const snapshot = await getDocs(q);
        if (ignore) return;

        const items = snapshot.docs
          .map((d) => ({
            id: d.id,
            ...d.data(),
          }))
          .filter((item) => item.userId === user.uid);

        items.sort((a, b) => {
          const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
          const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
          return timeB - timeA;
        });

        setBookings(items);
      } catch (err) {
        if (ignore) return;
        console.error("Failed to fetch bookings:", err);
        setError("Could not load your bookings. Please try again.");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchBookings();

    return () => {
      ignore = true;
    };
  }, [user]);

  const totalTravelers = bookings.reduce(
    (sum, b) => sum + Number(b.travelers || b.members || 1),
    0
  );
  const totalSpend = bookings.reduce((sum, b) => {
    const matchedTrip = trips.find((t) => t.id === Number(b.tripId));
    const travelers = Number(b.travelers || b.members || 1);
    const amount =
      b.totalPrice ?? b.total ?? (matchedTrip ? matchedTrip.price * travelers : 0);
    return sum + Number(amount || 0);
  }, 0);

  const handleConfirmCancel = async () => {
    if (!user || !cancelTarget || cancelTarget.userId !== user.uid) return;
    setCanceling(true);

    try {
      await deleteDoc(doc(db, "bookings", cancelTarget.id));
      setBookings((prev) => prev.filter((b) => b.id !== cancelTarget.id));
      showToast("Booking canceled successfully", "secondary");
      setCancelTarget(null);
    } catch (err) {
      console.error("Cancel booking error:", err);
      setError("Failed to cancel booking. Please try again.");
      setCancelTarget(null);
    } finally {
      setCanceling(false);
    }
  };

  return (
    <Container className="py-4 py-md-5 hh-animate-in">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
        <div>
          <span className="badge bg-hh-soft rounded-pill px-3 py-2 mb-2 fw-semibold">
            Account Dashboard
          </span>
          <h1 className="fw-bold mb-1">My Bookings</h1>
          <p className="text-muted mb-0">
            View receipts, manage trips, or cancel your reservations anytime.
          </p>
        </div>
        <Button
          as={Link}
          to="/trips"
          className="btn-hh-outline rounded-pill px-4 align-self-start align-self-sm-auto"
        >
          + Book Another Trip
        </Button>
      </div>

      {/* Summary KPI Strip */}
      {!loading && bookings.length > 0 && (
        <Row xs={1} sm={3} className="g-3 mb-4">
          <Col>
            <div className="hh-kpi-card">
              <div className="small text-muted fw-semibold">Total Bookings</div>
              <div className="fs-3 fw-bold text-hh-primary mt-1">
                {bookings.length}
              </div>
            </div>
          </Col>
          <Col>
            <div className="hh-kpi-card">
              <div className="small text-muted fw-semibold">Total Travelers</div>
              <div className="fs-3 fw-bold mt-1">{totalTravelers}</div>
            </div>
          </Col>
          <Col>
            <div className="hh-kpi-card">
              <div className="small text-muted fw-semibold">Total Value</div>
              <div className="fs-3 fw-bold text-hh-primary mt-1">
                {formatPrice(totalSpend)}
              </div>
            </div>
          </Col>
        </Row>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" className="hh-spinner" />
          <p className="text-muted mt-3 mb-0">Loading your bookings...</p>
        </div>
      ) : bookings.length === 0 ? (
        <Card className="hh-section-card p-5 text-center">
          <h4 className="fw-bold mb-2">No bookings yet</h4>
          <p className="text-muted mb-4">
            Looks like you haven&apos;t booked a trip yet. Start exploring our
            curated destinations!
          </p>
          <div>
            <Button
              as={Link}
              to="/trips"
              className="btn-hh-primary rounded-pill px-4"
            >
              Explore Trips
            </Button>
          </div>
        </Card>
      ) : (
        <Row xs={1} className="g-4">
          {bookings.map((booking) => {
            const matchedTrip = trips.find((t) => t.id === Number(booking.tripId));
            const imageSrc = booking.tripImage || matchedTrip?.image;
            const title = booking.tripName || matchedTrip?.name || "Trip Booking";
            const destination =
              booking.destination || matchedTrip?.destination || "";
            const travelers = booking.travelers || booking.members || 1;
            const total =
              booking.totalPrice ??
              booking.total ??
              (matchedTrip ? matchedTrip.price * Number(travelers) : 0);

            return (
              <Col key={booking.id}>
                <Card className="hh-section-card overflow-hidden">
                  <Row className="g-0 align-items-stretch">
                    {imageSrc && (
                      <Col md={4} lg={3}>
                        <img
                          src={imageSrc}
                          alt={title}
                          className="w-100 h-100"
                          style={{ minHeight: "210px", objectFit: "cover" }}
                        />
                      </Col>
                    )}

                    <Col md={imageSrc ? 8 : 12} lg={imageSrc ? 9 : 12}>
                      <Card.Body className="p-4 h-100 d-flex flex-column">
                        <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                          <div>
                            <div className="d-flex align-items-center gap-2 mb-1">
                              <Badge bg="success" className="rounded-pill px-2 py-1">
                                {booking.status || "Confirmed"}
                              </Badge>
                              <span className="text-muted small font-monospace">
                                #{booking.id.slice(0, 8).toUpperCase()}
                              </span>
                            </div>
                            <h4 className="fw-bold mb-0">{title}</h4>
                            {destination && (
                              <div className="text-muted small">{destination}</div>
                            )}
                          </div>

                          <div className="text-md-end">
                            <div className="small text-muted">Total Paid</div>
                            <div className="fw-bold fs-4 text-hh-primary">
                              {formatPrice(total)}
                            </div>
                          </div>
                        </div>

                        <Row className="g-3 mt-2 pt-3 border-top small">
                          <Col xs={6} sm={3}>
                            <div className="text-muted">Travel Date</div>
                            <div className="fw-semibold">
                              {formatBookingDate(booking.travelDate || booking.date)}
                            </div>
                          </Col>
                          <Col xs={6} sm={3}>
                            <div className="text-muted">Travelers</div>
                            <div className="fw-semibold">
                              {travelers} {Number(travelers) === 1 ? "Guest" : "Guests"}
                            </div>
                          </Col>
                          <Col xs={6} sm={3}>
                            <div className="text-muted">Contact</div>
                            <div className="fw-semibold">
                              {booking.phone || booking.mobile || "—"}
                            </div>
                          </Col>
                          <Col xs={6} sm={3}>
                            <div className="text-muted">Booked By</div>
                            <div className="fw-semibold text-truncate">
                              {booking.fullName || booking.name || booking.email}
                            </div>
                          </Col>
                        </Row>

                        {booking.message && (
                          <div className="mt-3 p-2 px-3 bg-light rounded-3 small text-muted">
                            <strong>Note:</strong> {booking.message}
                          </div>
                        )}

                        <div className="mt-auto pt-3 d-flex flex-wrap gap-2 justify-content-end">
                          <Button
                            size="sm"
                            variant="outline-dark"
                            className="rounded-pill px-3 fw-semibold"
                            onClick={() =>
                              setReceiptTarget({
                                ...booking,
                                title,
                                destination,
                                travelers,
                                total,
                              })
                            }
                          >
                            View Receipt
                          </Button>
                          {matchedTrip && (
                            <Button
                              as={Link}
                              to={`/trips/${matchedTrip.id}`}
                              size="sm"
                              className="btn-hh-outline rounded-pill px-3"
                            >
                              View Trip
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline-danger"
                            className="rounded-pill px-3 fw-semibold"
                            onClick={() => setCancelTarget(booking)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}

      {/* Printable Receipt Modal */}
      <Modal
        show={Boolean(receiptTarget)}
        onHide={() => setReceiptTarget(null)}
        centered
      >
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold">Booking Receipt</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {receiptTarget && (
            <div className="hh-receipt-ticket p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <div className="fw-bold fs-5">
                    Holiday<span className="text-hh-primary">Hub</span>
                  </div>
                  <div className="small text-muted">E-Booking Pass</div>
                </div>
                <Badge bg="success" className="rounded-pill px-3 py-2">
                  {receiptTarget.status || "Confirmed"}
                </Badge>
              </div>

              <hr />

              <h5 className="fw-bold mb-1">{receiptTarget.title}</h5>
              {receiptTarget.destination && (
                <p className="text-muted small mb-3">{receiptTarget.destination}</p>
              )}

              <div className="small d-flex flex-column gap-2">
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Booking ID</span>
                  <span className="fw-semibold font-monospace">
                    {receiptTarget.id.slice(0, 10).toUpperCase()}
                  </span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Traveler</span>
                  <span className="fw-semibold">
                    {receiptTarget.fullName ||
                      receiptTarget.name ||
                      receiptTarget.email}
                  </span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Travel Date</span>
                  <span className="fw-semibold">
                    {formatBookingDate(
                      receiptTarget.travelDate || receiptTarget.date
                    )}
                  </span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Guests</span>
                  <span className="fw-semibold">{receiptTarget.travelers}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Contact</span>
                  <span className="fw-semibold">
                    {receiptTarget.phone || receiptTarget.mobile || "—"}
                  </span>
                </div>
              </div>

              <hr />

              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-bold">Total Amount</span>
                <span className="fw-bold fs-4 text-hh-primary">
                  {formatPrice(receiptTarget.total)}
                </span>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="border-0 pt-0">
          <Button
            variant="outline-secondary"
            className="rounded-pill px-3"
            onClick={() => setReceiptTarget(null)}
          >
            Close
          </Button>
          <Button
            className="btn-hh-primary rounded-pill px-4"
            onClick={() => window.print()}
          >
            Print Receipt
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Cancel Confirmation Modal */}
      <Modal
        show={Boolean(cancelTarget)}
        onHide={() => setCancelTarget(null)}
        centered
      >
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold">Cancel Booking?</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-secondary">
          Are you sure you want to cancel your booking for{" "}
          <strong>{cancelTarget?.tripName || "this trip"}</strong>? This action
          cannot be undone.
        </Modal.Body>
        <Modal.Footer className="border-0 pt-0">
          <Button
            variant="outline-secondary"
            className="rounded-pill px-3"
            onClick={() => setCancelTarget(null)}
            disabled={canceling}
          >
            Keep Booking
          </Button>
          <Button
            variant="danger"
            className="rounded-pill px-3 fw-semibold"
            onClick={handleConfirmCancel}
            disabled={canceling}
          >
            {canceling ? (
              <>
                <Spinner size="sm" animation="border" className="me-2" />
                Canceling...
              </>
            ) : (
              "Yes, Cancel"
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default MyBooking;
