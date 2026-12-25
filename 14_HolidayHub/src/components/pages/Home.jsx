import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  Carousel,
  Col,
  Container,
  Form,
  InputGroup,
  Row,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { trips } from "../../data/trip";
import { formatPrice, getDifficultyVariant } from "../../utils/format";
import WishlistButton from "../ui/WishlistButton";



const HERO_SLIDES = [
  {
    image:
      "https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg",
    alt: "Beautiful white desert landscape",
    tag: "Curated Getaways",
    title: "Travel. Experience. Remember.",
    subtitle:
      "Explore vibrant cultures, taste local cuisines, and discover unforgettable journeys tailored for you.",
  },
  {
    image:
      "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
    alt: "Beautiful mountain landscape in Kashmir",
    tag: "Top Rated Tours",
    title: "Discover Beautiful Destinations",
    subtitle:
      "From crystal-clear beaches to majestic mountain peaks, travel to places that inspire your soul.",
  },
  {
    image:
      "https://images.pexels.com/photos/1174732/pexels-photo-1174732.jpeg",
    alt: "Tropical island with beautiful blue water",
    tag: "Hassle-Free Booking",
    title: "Plan Your Next Adventure Today",
    subtitle:
      "Handpicked stays, guided itineraries, and transparent pricing — all in one seamless platform.",
  },
];


const FEATURES = [
  {
    title: "Handpicked Itineraries",
    text: "Every trip is thoughtfully planned with top sights, comfortable stays, and balanced leisure time.",
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
  {
    title: "Transparent Pricing",
    text: "Clear inclusions, exclusions, and instant total calculations with zero hidden booking charges.",
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Secure & Instant Booking",
    text: "Protected account login powered by Firebase so you can book and manage your trips anytime.",
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Quick Inquiry Support",
    text: "Have questions before booking? Send an inquiry directly from any trip details page in seconds.",
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

const STEPS = [
  {
    step: "1",
    title: "Discover & Compare",
    text: "Filter by budget, difficulty, or rating and save your favorite packages to your wishlist.",
  },
  {
    step: "2",
    title: "Inquire or Customize",
    text: "Review the full day-by-day itinerary and send a quick inquiry if you have special requests.",
  },
  {
    step: "3",
    title: "Confirm & Go",
    text: "Book securely in seconds, get a printable confirmation receipt, and track everything in My Bookings.",
  },
];

const REVIEWS = [
  {
    name: "Priya Patel",
    trip: "Swiss Alps Adventure",
    rating: 5,
    quote:
      "The Glacier Express ride and Zermatt hotel were flawless. Booking took less than two minutes!",
  },
  {
    name: "Rohan Mehta",
    trip: "Tropical Bali Escape",
    rating: 5,
    quote:
      "Perfect balance of beach relaxation and Ubud sightseeing. Clear pricing with zero surprises.",
  },
  {
    name: "Sneha Desai",
    trip: "Santorini Island Retreat",
    rating: 5,
    quote:
      "Loved being able to save trips to my wishlist and compare before confirming with family.",
  },
];

function CarouselComponent() {
  const navigate = useNavigate();
  const [quickSearch, setQuickSearch] = useState("");
  const [quickDifficulty, setQuickDifficulty] = useState("All");

  const avgRating = (
    trips.reduce((sum, t) => sum + t.rating, 0) / trips.length
  ).toFixed(1);

  const featuredTrips = [...trips]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickSearch.trim()) params.set("q", quickSearch.trim());
    if (quickDifficulty !== "All") params.set("difficulty", quickDifficulty);
    const qs = params.toString();
    navigate(qs ? `/trips?${qs}` : "/trips");
  };

  return (
    <div className="hh-animate-in">
      <Carousel fade interval={4800} pause="hover">
        {HERO_SLIDES.map((slide, index) => (
          <Carousel.Item key={index} className="hh-hero-slide">
            <img src={slide.image} alt={slide.alt} />
            <div className="hh-hero-overlay" />
            <Carousel.Caption className="hh-hero-caption">
              <Badge
                bg="light"
                text="dark"
                className="rounded-pill px-3 py-2 mb-3 fw-semibold"
              >
                {slide.tag}
              </Badge>
              <h1 className="display-5 fw-bold mb-3">{slide.title}</h1>
              <p className="fs-5 hh-hero-subtitle mb-4 d-none d-sm-block">
                {slide.subtitle}
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Button
                  as={Link}
                  to="/trips"
                  size="lg"
                  className="btn-hh-primary rounded-pill px-4"
                >
                  Explore Trips
                </Button>
                <Button
                  as={Link}
                  to="/saved"
                  size="lg"
                  variant="outline-light"
                  className="rounded-pill px-4 fw-semibold"
                >
                  View Wishlist
                </Button>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>

      {/* Overlapping Quick Search + Stats Bar */}
      <Container>
        <div className="hh-hero-bar">
          <Form onSubmit={handleQuickSearch}>
            <Row className="g-3 align-items-center">
              <Col lg={5}>
                <InputGroup size="lg">
                  <InputGroup.Text className="bg-white border-end-0 text-muted">
                    <svg
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
                    </svg>
                  </InputGroup.Text>
                  <Form.Control
                    type="search"
                    className="border-start-0 fs-6"
                    placeholder="Where do you want to go? (e.g. Bali, Paris)"
                    value={quickSearch}
                    onChange={(e) => setQuickSearch(e.target.value)}
                  />
                </InputGroup>
              </Col>

              <Col sm={6} lg={3}>
                <Form.Select
                  size="lg"
                  className="fs-6"
                  aria-label="Select difficulty"
                  value={quickDifficulty}
                  onChange={(e) => setQuickDifficulty(e.target.value)}
                >
                  <option value="All">All Difficulty Levels</option>
                  <option value="Easy">Easy</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Challenging">Challenging</option>
                </Form.Select>
              </Col>

              <Col sm={6} lg={4} className="d-grid">
                <Button
                  type="submit"
                  size="lg"
                  className="btn-hh-primary rounded-pill fs-6"
                >
                  Search Trips →
                </Button>
              </Col>
            </Row>
          </Form>

          <Row className="g-3 mt-2 pt-3 border-top text-center">
            <Col xs={6} md={3}>
              <div className="hh-stat-value">{trips.length}+</div>
              <div className="hh-stat-label">Curated Packages</div>
            </Col>
            <Col xs={6} md={3}>
              <div className="hh-stat-value">★ {avgRating}</div>
              <div className="hh-stat-label">Average Rating</div>
            </Col>
            <Col xs={6} md={3}>
              <div className="hh-stat-value">24/7</div>
              <div className="hh-stat-label">Trip Assistance</div>
            </Col>
            <Col xs={6} md={3}>
              <div className="hh-stat-value">100%</div>
              <div className="hh-stat-label">Secure Bookings</div>
            </Col>
          </Row>
        </div>
      </Container>

      {/* Why Choose Us */}
      <Container className="py-5 mt-3">
        <div className="text-center mb-5">
          <span className="badge bg-hh-soft rounded-pill px-3 py-2 mb-2 fw-semibold">
            Why HolidayHub
          </span>
          <h2 className="fw-bold mb-2">Travel Smarter, Stress Less</h2>
          <p className="text-muted mb-0 mx-auto" style={{ maxWidth: "560px" }}>
            Everything you need to discover, compare, and confirm your dream vacation
            in one clean experience.
          </p>
        </div>

        <Row xs={1} sm={2} lg={4} className="g-4">
          {FEATURES.map((item) => (
            <Col key={item.title}>
              <div className="hh-feature-card">
                <div className="hh-feature-icon">{item.icon}</div>
                <h5 className="fw-bold mb-2">{item.title}</h5>
                <p className="text-muted small mb-0">{item.text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Featured Trips */}
      <section className="py-5 hh-section-alt">
        <Container>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
            <div>
              <span className="badge bg-hh-soft rounded-pill px-3 py-2 mb-2 fw-semibold">
                Traveler Favorites
              </span>
              <h2 className="fw-bold mb-1">Top-Rated Destinations</h2>
              <p className="text-muted mb-0">
                Most-loved tour packages picked from our {trips.length} curated trips.
              </p>
            </div>
            <Button
              as={Link}
              to="/trips"
              className="btn-hh-outline rounded-pill px-4 align-self-start align-self-md-auto"
            >
              View All Trips
            </Button>
          </div>

          <Row xs={1} sm={2} lg={4} className="g-4">
            {featuredTrips.map((t) => (
              <Col key={t.id}>
                <Card className="hh-trip-card">
                  <div className="hh-trip-img-wrap">
                    <img src={t.image} alt={t.name} />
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
                    <div className="mt-auto d-flex justify-content-between align-items-center pt-2 border-top">
                      <div>
                        <div className="fw-bold text-hh-primary">
                          {formatPrice(t.price)}
                        </div>
                        <div className="small text-muted">{t.duration}</div>
                      </div>
                      <Button
                        size="sm"
                        className="btn-hh-primary rounded-pill px-3"
                        onClick={() => navigate(`/trips/${t.id}`)}
                      >
                        Details
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* How It Works */}
      <Container className="py-5">
        <div className="text-center mb-5">
          <span className="badge bg-hh-soft rounded-pill px-3 py-2 mb-2 fw-semibold">
            Simple Process
          </span>
          <h2 className="fw-bold mb-2">How It Works</h2>
          <p className="text-muted mb-0">
            From dreaming to boarding in three easy steps.
          </p>
        </div>
        <Row xs={1} md={3} className="g-4">
          {STEPS.map((item) => (
            <Col key={item.step}>
              <div className="hh-feature-card text-center">
                <div className="hh-step-number mx-auto">{item.step}</div>
                <h5 className="fw-bold mb-2">{item.title}</h5>
                <p className="text-muted small mb-0">{item.text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Traveler Reviews */}
      <section className="py-5 hh-section-alt">
        <Container>
          <div className="text-center mb-5">
            <span className="badge bg-hh-soft rounded-pill px-3 py-2 mb-2 fw-semibold">
              Testimonials
            </span>
            <h2 className="fw-bold mb-2">Loved by Travelers</h2>
            <p className="text-muted mb-0">
              Real stories from guests who explored the world with HolidayHub.
            </p>
          </div>
          <Row xs={1} md={3} className="g-4">
            {REVIEWS.map((review) => (
              <Col key={review.name}>
                <div className="hh-review-card d-flex flex-column">
                  <div className="text-warning mb-2 fs-5">
                    {"★".repeat(review.rating)}
                  </div>
                  <p className="text-secondary mb-4 flex-grow-1">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="d-flex align-items-center gap-2 pt-3 border-top">
                    <span className="hh-avatar">{review.name.charAt(0)}</span>
                    <div>
                      <div className="fw-bold small">{review.name}</div>
                      <div className="text-muted" style={{ fontSize: "0.78rem" }}>
                        {review.trip}
                      </div>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Banner */}
      <Container className="py-5">
        <div className="hh-cta-banner p-4 p-md-5 text-center text-md-start">
          <Row className="align-items-center g-4">
            <Col md={8}>
              <h2 className="fw-bold mb-2">Ready for Your Next Escape?</h2>
              <p className="hh-cta-subtitle mb-0 fs-5">
                Browse all {trips.length} destinations, check full day-by-day
                itineraries, and reserve your spot in minutes.
              </p>
            </Col>
            <Col md={4} className="text-md-end">
              <Button
                as={Link}
                to="/trips"
                size="lg"
                variant="light"
                className="rounded-pill px-4 fw-bold text-hh-primary"
              >
                Browse All Trips
              </Button>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
}

export default CarouselComponent;
