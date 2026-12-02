import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";

import { auth } from "../config/firebase";

const googleProvider = new GoogleAuthProvider();

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  const [authData, setAuthData] = useState({
    email: "",
    password: "",
  });

  const [user, setUser] = useState("");

  const handleChange = (field, e) => {
    setAuthData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const result = await signInWithEmailAndPassword(
          auth,
          authData.email,
          authData.password
        );
        setUser(result.user.email);
      } else {
        const result = await createUserWithEmailAndPassword(
          auth,
          authData.email,
          authData.password
        );
        setUser(result.user.email);
      }
    } catch (error) {
      console.log("Authentication Error:", error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user.email);
    } catch (error) {
      console.log("Google Login Error:", error.message);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4 text-center">{isLogin ? "Login" : "Sign Up"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            value={authData.email}
            onChange={(e) => handleChange("email", e)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter your password"
            value={authData.password}
            onChange={(e) => handleChange("password", e)}
            required
          />
        </div>

        <div className="d-grid gap-2">
          <button type="submit" className="btn btn-primary">
            {isLogin ? "Login" : "Sign Up"}
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "New User? Sign Up" : "Already have an account? Login"}
          </button>

          <button
            type="button"
            className="btn btn-outline-dark"
            onClick={handleGoogleLogin}
          >
            Login with Google
          </button>
        </div>
      </form>

      {user && (
        <div className=" text-success mt-4 text-center">
          Welcome, {user}
        </div>
      )}
    </div>
  );
};

export default Auth;