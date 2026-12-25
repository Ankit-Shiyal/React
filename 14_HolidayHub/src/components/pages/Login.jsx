import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Alert, Button, Form, InputGroup, Spinner } from "react-bootstrap";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, googleProvider } from "../../config/firebase";

const getFriendlyAuthError = (code) => {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password. Please try again.";
    case "auth/email-already-in-use":
      return "This email is already registered. Try logging in instead.";
    case "auth/weak-password":
      return "Password should be at least 6 characters long.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/popup-closed-by-user":
      return "Google sign-in popup was closed before completing.";
    default:
      return "Something went wrong. Please try again.";
  }
};

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/trips";

  const [authData, setAuthData] = useState({
    email: "",
    password: "",
  });
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field, e) => {
    setError("");
    setAuthData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, authData.email, authData.password);
      } else {
        await createUserWithEmailAndPassword(
          auth,
          authData.email,
          authData.password
        );
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFriendlyAuthError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      await signInWithPopup(auth, googleProvider);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFriendlyAuthError(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hh-auth-wrapper hh-animate-in">
      <div className="hh-auth-card p-4 p-sm-5">
        <div className="text-center mb-4">
          <div className="hh-brand-badge mx-auto mb-3" style={{ width: 48, height: 48, fontSize: "1.35rem" }}>
            H
          </div>
          <h2 className="fw-bold mb-1">
            {isLogin ? "Welcome Back!" : "Create Your Account"}
          </h2>
          <p className="text-muted mb-0">
            {isLogin
              ? "Login to book and manage your trips"
              : "Sign up to start planning your next getaway"}
          </p>
        </div>

        {location.state?.from && (
          <Alert variant="info" className="py-2 small text-center">
            Please login to continue to your requested page.
          </Alert>
        )}

        {error && (
          <Alert variant="danger" className="py-2 small">
            {error}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="authEmail">
            <Form.Label className="fw-semibold small">Email Address</Form.Label>
            <Form.Control
              type="email"
              size="lg"
              placeholder="you@example.com"
              value={authData.email}
              onChange={(e) => handleChange("email", e)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="authPassword">
            <Form.Label className="fw-semibold small">Password</Form.Label>
            <InputGroup size="lg">
              <Form.Control
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={authData.password}
                onChange={(e) => handleChange("password", e)}
                minLength={6}
                required
              />
              <Button
                variant="outline-secondary"
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="fs-6 px-3"
              >
                {showPassword ? "Hide" : "Show"}
              </Button>
            </InputGroup>
          </Form.Group>

          <Button
            type="submit"
            size="lg"
            className="btn-hh-primary w-100 rounded-pill mb-3"
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner size="sm" animation="border" className="me-2" />
                {isLogin ? "Logging in..." : "Creating account..."}
              </>
            ) : isLogin ? (
              "Login"
            ) : (
              "Sign Up"
            )}
          </Button>
        </Form>

        <div className="d-flex align-items-center gap-2 my-3">
          <hr className="flex-grow-1 m-0" />
          <span className="text-muted small fw-semibold">OR</span>
          <hr className="flex-grow-1 m-0" />
        </div>

        <Button
          type="button"
          variant="outline-dark"
          size="lg"
          className="w-100 rounded-pill mb-3 d-flex align-items-center justify-content-center gap-2 fw-semibold fs-6"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path
              fill="#FFC107"
              d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
            />
            <path
              fill="#FF3D00"
              d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
            />
            <path
              fill="#4CAF50"
              d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
            />
            <path
              fill="#1976D2"
              d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
            />
          </svg>
          Continue with Google
        </Button>

        <div className="text-center mt-3 small">
          <span className="text-muted">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
          </span>
          <button
            type="button"
            className="btn btn-link text-decoration-none fw-bold text-hh-primary p-0"
            onClick={() => {
              setIsLogin((prev) => !prev);
              setError("");
            }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
