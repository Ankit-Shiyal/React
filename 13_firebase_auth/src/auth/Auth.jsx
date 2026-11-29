
import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "../config/firebase";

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

  return (
    <>
      <h1>{isLogin ? "Login" : "Sign Up"}</h1>

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={authData.email}
          onChange={(e) => handleChange("email", e)}
          required
        />

        <br />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={authData.password}
          onChange={(e) => handleChange("password", e)}
          required
        />

        <br />

        <button type="submit">
          {isLogin ? "Login" : "Sign Up"}
        </button>

        <br />

        <button
          type="button"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "New User? Sign Up" : "Already have an account? Login"}
        </button>
      </form>

      {user && <h3>Welcome, {user}</h3>}
    </>
  );
};

export default Auth;
