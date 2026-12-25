import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  Col,
  Container,
  Form,
  InputGroup,
  Row,
} from "react-bootstrap";
import { useNavigate, useSearchParams } from "react-router-dom";
import { trips } from "../../data/trip";
import { formatPrice, getDifficultyVariant } from "../../utils/format";
import WishlistButton from "../ui/WishlistButton";

const DIFFICULTIES = ["All", "Easy", "Moderate", "Challenging"];
const BUDGET_OPTIONS = [
  { value: "all", label: "All Budgets" },
  { value: "under-100k", label: "Under ₹1,00,000" },
  { value: "100k-140k", label: "₹1,00,000 – ₹1,40,000" },
  { value: "above-140k", label: "₹1,40,000+" },
];

const Trips = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [difficulty, setDifficulty] = useState(
    DIFFICULTIES.includes(searchParams.get("difficulty"))
      ? searchParams.get("difficulty")
      : "All"
  );
  const [budget, setBudget] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");

  const filteredTrips = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = trips.filter((t) => {
      const matchesDifficulty =
        difficulty === "All" || t.difficulty === difficulty;
      const matchesQuery =
        !query ||
        t.name.toLowerCase().includes(query) ||
        t.destination.toLowerCase().includes(query) ||
        t.overview.toLowerCase().includes(query);

      let matchesBudget = true;
      if (budget === "under-100k") matchesBudget = t.price < 100000;
      else if (budget === "100k-140k")
        matchesBudget = t.price >= 100000 && t.price <= 140000;
      else if (budget === "above-140k") matchesBudget = t.price > 140000;

      return matchesDifficulty && matchesQuery && matchesBudget;
    });

    switch (sortBy) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return list;
    }
  }, [searchQuery, difficulty, budget, sortBy]);

  const hasFilters =
    Boolean(searchQuery) ||
    difficulty !== "All" ||
    budget !== "all" ||
    sortBy !== "featured";

  const handleReset = () => {
    setSearchQuery("");
    setDifficulty("All");
    setBudget("all");
    setSortBy("featured");
    setSearchParams({});
  };

  return (
    <Container className="py-4 py-md-5 hh-animate-in">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
        <div>
          <span className="badge bg-hh-soft rounded-pill px-3 py-2 mb-2 fw-semibold">
            {trips.length} Curated Packages
          </span>
          <h1 className="fw-bold mb-1">Explore All Trips</h1>
          <p className="text-muted mb-0">
            Search by destination, filter by difficulty or budget, and save your
            favorites.
          </p>
        </div>

        <ButtonGroup aria-label="View mode" className="align-self-start align-self-md-auto">
          <Button
            size="sm"
            variant={viewMode === "grid" ? "dark" : "outline-secondary"}
            onClick={() => setViewMode("grid")}
            className="px-3 fw-semibold"
          >
            Grid
          </Button>
          <Button
            size="sm"
            variant={viewMode === "list" ? "dark" : "outline-secondary"}
            onClick={() => setViewMode("list")}
            className="px-3 fw-semibold"
          >
            List
          </Button>
        </ButtonGroup>
      </div>

      {/* Filter & Search Bar */}
      <div className="hh-filter-bar mb-4">
        <Row className="g-3 align-items-center">
          <Col md={12} lg={4}>
            <InputGroup>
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
                className="border-start-0"
                placeholder="Search destination or trip name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </InputGroup>
          </Col>

          <Col sm={6} md={4} lg={3}>
            <Form.Select
              aria-label="Filter by budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            >
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col sm={6} md={4} lg={3}>
            <Form.Select
              aria-label="Sort trips"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </Form.Select>
          </Col>

          <Col md={4} lg={2} className="text-md-end">
            <span className="text-muted small fw-semibold me-2">
              {filteredTrips.length}/{trips.length} trips
            </span>
            {hasFilters && (
              <Button
                variant="link"
                size="sm"
                className="text-decoration-none text-hh-primary fw-semibold p-0"
                onClick={handleReset}
              >
                Reset
              </Button>
            )}
          </Col>
        </Row>

        <div className="d-flex flex-wrap gap-2 mt-3 pt-3 border-top">
          {DIFFICULTIES.map((level) => (
            <button
              key={level}
              type="button"
              className={`hh-filter-chip ${difficulty === level ? "active" : ""}`}
              onClick={() => setDifficulty(level)}
            >
              {level === "All" ? "All Levels" : level}
            </button>
          ))}
        </div>
      </div>

      {/* Trip Cards */}
      {filteredTrips.length === 0 ? (
        <Card className="hh-section-card p-5 text-center">
          <h4 className="fw-bold mb-2">No trips match your filters</h4>
          <p className="text-muted mb-3">
            Try changing your search term, budget, or difficulty filter.
          </p>
          <div>
            <Button
              className="btn-hh-primary rounded-pill px-4"
              onClick={handleReset}
            >
              Clear All Filters
            </Button>
          </div>
        </Card>
      ) : viewMode === "grid" ? (
        <Row xs={1} sm={2} lg={3} xl={4} className="g-4">
          {filteredTrips.map((t) => (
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
      ) : (
        <Row xs={1} className="g-4">
          {filteredTrips.map((t) => (
            <Col key={t.id}>
              <Card className="hh-trip-card">
                <Row className="g-0 align-items-stretch">
                  <Col md={4} className="position-relative overflow-hidden">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="hh-trip-list-img"
                      loading="lazy"
                    />
                    <Badge
                      bg={getDifficultyVariant(t.difficulty)}
                      className="hh-difficulty-pill"
                    >
                      {t.difficulty}
                    </Badge>
                    <WishlistButton tripId={t.id} tripName={t.name} />
                    <span className="hh-rating-pill">★ {t.rating}</span>
                  </Col>

                  <Col md={8}>
                    <Card.Body className="p-4 h-100 d-flex flex-column">
                      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                        <div>
                          <div className="small text-muted mb-1">
                            {t.destination}
                          </div>
                          <h4 className="fw-bold mb-1">{t.name}</h4>
                        </div>
                        <div className="text-md-end">
                          <div className="fw-bold fs-4 text-hh-primary lh-1">
                            {formatPrice(t.price)}
                          </div>
                          <small className="text-muted">per person</small>
                        </div>
                      </div>

                      <p className="text-secondary mb-3">{t.overview}</p>

                      <div className="d-flex flex-wrap gap-2 mb-3">
                        <Badge
                          bg="light"
                          text="dark"
                          className="border fw-semibold px-2 py-1"
                        >
                          {t.duration}
                        </Badge>
                        {t.highlights.slice(0, 3).map((h, i) => (
                          <Badge
                            key={i}
                            className="bg-hh-soft fw-medium px-2 py-1"
                          >
                            {h}
                          </Badge>
                        ))}
                      </div>

                      <div className="mt-auto pt-3 border-top d-flex flex-wrap justify-content-between align-items-center gap-2">
                        <small className="text-muted">
                          Best time: {t.bestTimeToVisit}
                        </small>
                        <Button
                          className="btn-hh-primary rounded-pill px-4"
                          onClick={() => navigate(`/trips/${t.id}`)}
                        >
                          View Details →
                        </Button>
                      </div>
                    </Card.Body>
                  </Col>
                </Row>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Trips;
