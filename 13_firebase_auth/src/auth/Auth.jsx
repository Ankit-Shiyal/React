import React, { useState } from "react";

const Auth = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const [isSignUp, setIsSignUp] = useState(false);

  const handleChange = (field, e) => {
    setInput((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Input Data:", input);
  };

  return (
    <>
      <h1>{isSignUp ? "Sign Up" : "Login"}</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={input.email}
          onChange={(e) => handleChange("email", e)}
        />

        <br />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={input.password}
          onChange={(e) => handleChange("password", e)}
        />

        <br />

        <button type="submit">
          {isSignUp ? "Sign Up" : "Login"}
        </button>

        <br />

        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
        >
          {isSignUp ? "Already account? Login" : "New User"}
        </button>
      </form>
    </>
  );
};

export default Auth;