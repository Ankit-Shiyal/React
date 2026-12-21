
import { useContext } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink, useNavigate } from "react-router-dom";
import { authContext } from "../../context/AuthContext";
import { Button } from "react-bootstrap";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";

function NavbarComponents() {
    const { user } = useContext(authContext);
    const navigate = useNavigate();

    const handleLogOut = async () => {
        try {
            await signOut(auth);
            navigate("/auth");
        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand as={NavLink} to="/">
                    HolidayHub
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={NavLink} to="/">
                            Home
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/trips">
                            Trips
                        </Nav.Link>

                        {user ? (
                            <Button onClick={handleLogOut}>
                                Logout
                            </Button>
                        ) : (
                            <Nav.Link as={NavLink} to="/auth">
                                Login
                            </Nav.Link>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavbarComponents;
