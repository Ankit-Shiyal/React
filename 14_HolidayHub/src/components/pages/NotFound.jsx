import { Button, Card, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Container className="py-5 text-center">
      <Card
        className="hh-section-card p-5 mx-auto"
        style={{ maxWidth: "520px" }}
      >
        <div className="display-3 fw-bold text-hh-primary mb-2">404</div>
        <h3 className="fw-bold mb-2">Page Not Found</h3>
        <p className="text-muted mb-4">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Button as={Link} to="/" className="btn-hh-primary rounded-pill px-4">
            Go Home
          </Button>
          <Button
            as={Link}
            to="/trips"
            className="btn-hh-outline rounded-pill px-4"
          >
            Browse Trips
          </Button>
        </div>
      </Card>
    </Container>
  );
};

export default NotFound;
