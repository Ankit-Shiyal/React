import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="hh-footer pt-5 pb-4">
      <Container>
        <Row className="g-4">
          <Col md={5}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="hh-brand-badge">H</span>
              <span className="fs-4 fw-bold text-white">HolidayHub</span>
            </div>
            <p className="hh-footer-text mb-0" style={{ maxWidth: "360px" }}>
              Discover curated domestic and international tour packages, compare
              itineraries, and book your next unforgettable holiday with ease.
            </p>
          </Col>

          <Col xs={6} md={3}>
            <h6 className="text-white fw-bold text-uppercase small mb-3">
              Explore
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/trips">All Trips</Link>
              </li>
              <li>
                <Link to="/saved">Saved Trips</Link>
              </li>
              <li>
                <Link to="/my-bookings">My Bookings</Link>
              </li>
              <li>
                <Link to="/auth">Login / Sign Up</Link>
              </li>
            </ul>
          </Col>

          <Col xs={6} md={4}>
            <h6 className="text-white fw-bold text-uppercase small mb-3">
              Support
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small hh-footer-text">
              <li>Email: support@holidayhub.travel</li>
              <li>Phone: +91 98765 43210</li>
              <li>Hours: Mon – Sat, 9:00 AM – 7:00 PM IST</li>
            </ul>
          </Col>
        </Row>

        <hr className="border-secondary opacity-25 my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small hh-footer-text">
          <span>© {year} HolidayHub. All rights reserved.</span>
          <span>Built with React, Bootstrap & Firebase</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
