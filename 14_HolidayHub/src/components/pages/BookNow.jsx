
import { useParams } from "react-router-dom";
import {
  Container,
  Image,
  Row,
  Col,
  Form,
  Button,
  Card
} from "react-bootstrap";
import { useState } from "react";
import { trips } from "../../data/trip";

const BookNow = () => {
  const { id } = useParams();
  const trip = trips.find((t) => t.id === Number(id));

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    travelers: "1",
    message: "",
  });
  const handleChange = (field, e) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }))
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  if (!trip) return null;

  return (
    <Container className="py-5">
      <Row className="g-4 align-items-start">

        <Col md={7}>
          <Image
            src={trip.image}
            alt={trip.name}
            fluid
            className="rounded-4 shadow w-100"
            style={{ maxHeight: "550px", objectFit: "cover" }}
          />

          <h3 className="fw-bold mt-4">{trip.name}</h3>
          <p className="text-secondary">{trip.destination}</p>

          <h4 className="text-primary fw-bold">
            ₹{trip.price} <small className="text-secondary fs-6">/ person</small>
          </h4>
        </Col>

        <Col md={5}>
          <Card className="border-0 shadow rounded-4">
            <Card.Body className="p-4">

              <h3 className="fw-bold mb-2">Confirm Your Booking</h3>
              <p className="text-secondary mb-4">
                Please fill in your details below.
              </p>

              <Form onSubmit={handleSubmit}>

                <Form.Floating className="mb-3">
                  <Form.Control
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e)}
                    required
                  />
                  <label>Full Name</label>
                </Form.Floating>

                <Form.Floating className="mb-3">
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e)}

                    required
                  />
                  <label>Email Address</label>
                </Form.Floating>

                <Form.Floating className="mb-3">
                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="Mobile Number"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e)}

                    required
                  />
                  <label>Mobile Number</label>
                </Form.Floating>

                <Form.Floating className="mb-3">
                  <Form.Control
                    type="date"
                    name="travelDate"
                    placeholder="Travel Date"
                    value={formData.travelDate}
                    onChange={(e) => handleChange("travelDate", e)}

                    required
                  />
                  <label>Travel Date</label>
                </Form.Floating>
                <Form.Floating className="mb-3">
                  <Form.Control
                    type="number"
                    name="travelers"
                    placeholder="Number of Travelers"
                    min="1"
                    max="20"
                    value={formData.travelers}
                    onChange={(e) => handleChange("travelers", e)}

                    required
                  />
                  <label>Number of Travelers</label>
                </Form.Floating>
                <Form.Floating className="mb-4">
                  <Form.Control
                    as="textarea"
                    name="message"
                    placeholder="Special Request"
                    style={{ height: "110px" }}
                    value={formData.message}
                    onChange={(e) => handleChange("message", e)}

                  />
                  <label>Special Request (Optional)</label>
                </Form.Floating>


                <Button
                  type="submit"
                  variant="primary"
                  className="w-100 py-3 rounded-3 fw-semibold"
                >
                  Confirm Booking
                </Button>

              </Form>
            </Card.Body>
          </Card>
        </Col>

      </Row>
    </Container>
  );
};

export default BookNow;
