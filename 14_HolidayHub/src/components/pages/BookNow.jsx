import { useParams } from "react-router-dom";
import { Container, Image,Row,Col,Badge } from "react-bootstrap";
import { trips } from "../../data/trip";

const BookNow = () => {
  const { id } = useParams();
  const trip = trips.find((t) => t.id === Number(id));

  if (!trip) return null;

  return (
    <Container className="mt-4 text-center">
      <Row>
        <Col className="col-md-8">
        <Image
        src={trip.image}
        alt={trip.name}
        fluid
        className="rounded-4 shadow"
        style={{ maxHeight: "600px", objectFit: "cover" }}
      />
        </Col>


      </Row>

      
    </Container>
  );
};

export default BookNow;
