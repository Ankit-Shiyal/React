import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { trips } from "../../data/trip";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";
import { formatPrice, getDifficultyVariant } from "../../utils/format";
import WishlistButton from "../ui/WishlistButton";

const SavedTrips = () => {
  const navigate = useNavigate();
  const { savedIds, clearWishlist } = useWishlist();
  const { showToast } = useToast();

  const savedTrips = trips.filter((t) => savedIds.includes(t.id));

  const handleClearAll = () => {
    clearWishlist();
    showToast("Cleared all saved trips", "secondary");
  };

  return (
    <Container className="py-4 py-md-5 hh-animate-in">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
        <div>
          <span className="badge bg-hh-soft rounded-pill px-3 py-2 mb-2 fw-semibold">
            Your Wishlist
          </span>
          <h1 className="fw-bold mb-1">Saved Trips</h1>
          <p className="text-muted mb-0">
            Keep track of your favorite destinations and book whenever you&apos;re
            ready.
          </p>
        </div>

        {savedTrips.length > 0 && (
          <Button
            variant="outline-danger"
            size="sm"
            className="rounded-pill px-3 fw-semibold align-self-start align-self-sm-auto"
            onClick={handleClearAll}
          >
            Clear All ({savedTrips.length})
          </Button>
        )}
      </div>

      {savedTrips.length === 0 ? (
        <Card className="hh-section-card p-5 text-center">
          <div
            className="rounded-circle bg-danger bg-opacity-10 text-danger d-inline-flex align-items-center justify-content-center mx-auto mb-3"
            style={{ width: 68, height: 68 }}
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <h4 className="fw-bold mb-2">No saved trips yet</h4>
          <p className="text-muted mb-4 mx-auto" style={{ maxWidth: "420px" }}>
            Tap the heart icon on any trip card to save destinations here for quick
            comparison later.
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
        <Row xs={1} sm={2} lg={3} xl={4} className="g-4">
          {savedTrips.map((t) => (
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
                  <p className="hh-overview-clamp mb-3">{t.overview}</p>

                  <div className="mt-auto pt-3 border-top">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div>
                        <div className="fw-bold fs-5 text-hh-primary lh-1">
                          {formatPrice(t.price)}
                        </div>
                        <small className="text-muted">per person</small>
                      </div>
                      <Badge
                        bg="light"
                        text="dark"
                        className="border fw-semibold px-2 py-1"
                      >
                        {t.duration}
                      </Badge>
                    </div>
                    <Button
                      className="btn-hh-primary w-100 rounded-pill mt-1"
                      onClick={() => navigate(`/trips/${t.id}`)}
                    >
                      View Details
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default SavedTrips;
