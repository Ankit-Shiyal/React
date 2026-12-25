import { useContext } from "react";
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { authContext } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";
import { auth } from "../../config/firebase";

function NavbarComponents() {
  const { user } = useContext(authContext);
  const { savedIds } = useWishlist();
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      await signOut(auth);
      navigate("/auth");
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  const displayName =
    user?.displayName || (user?.email ? user.email.split("@")[0] : "Traveler");
  const avatarLetter = displayName.charAt(0).toUpperCase();

  return (
    <Navbar expand="lg" sticky="top" className="hh-navbar" collapseOnSelect>
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="hh-brand">
          <span className="hh-brand-badge">H</span>
          <span>
            Holiday<span className="text-hh-primary">Hub</span>
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="hh-main-navbar" />

        <Navbar.Collapse id="hh-main-navbar">
          <Nav className="ms-auto align-items-lg-center gap-1 gap-lg-2 mt-3 mt-lg-0">
            <Nav.Link as={NavLink} to="/" end className="hh-nav-link">
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/trips" className="hh-nav-link">
              Trips
            </Nav.Link>

            {user && (
              <>
                <Nav.Link as={NavLink} to="/saved" className="hh-nav-link">
                  <span>Saved</span>
                  {savedIds.length > 0 && (
                    <span className="hh-nav-count">{savedIds.length}</span>
                  )}
                </Nav.Link>

                <Nav.Link as={NavLink} to="/my-bookings" className="hh-nav-link">
                  My Bookings
                </Nav.Link>
              </>
            )}

            {user ? (
              <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-2 ms-lg-2 mt-2 mt-lg-0">
                <span className="hh-user-chip" title={user.email || displayName}>
                  <span className="hh-avatar">{avatarLetter}</span>
                  <span>{displayName}</span>
                </span>
                <Button
                  size="sm"
                  variant="outline-danger"
                  className="rounded-pill px-3 fw-semibold"
                  onClick={handleLogOut}
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                as={NavLink}
                to="/auth"
                className="btn-hh-primary rounded-pill px-4 ms-lg-2 mt-2 mt-lg-0"
              >
                Login
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponents;
