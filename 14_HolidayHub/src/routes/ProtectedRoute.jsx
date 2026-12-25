import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Container, Spinner } from "react-bootstrap";
import { authContext } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(authContext);
  const location = useLocation();

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" className="hh-spinner" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="text-muted mt-3 mb-0">Checking your session...</p>
      </Container>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  return children;
};

export default ProtectedRoute;
