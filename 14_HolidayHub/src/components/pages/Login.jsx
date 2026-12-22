
import React, { useState } from 'react'
import { useLocation, useNavigate } from "react-router-dom"

import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider
} from "firebase/auth"

import { auth } from "../../config/firebase"

const googleProvider = new GoogleAuthProvider()

const Auth = () => {
     const navigate = useNavigate()
     const location = useLocation()
     const redirectTo = location.state?.from || "/trips"

    const [authData, setAuthData] = useState({
        email: "",
        password: ""
    })

    const [isLogin, setIsLogin] = useState(true)
    const [user, setUser] = useState("")

    const handelChange = (field, e) => {
        setAuthData((prev) => ({
            ...prev,
            [field]: e.target.value,
        }))
    }

    const handelSubmit = async (e) => {
        e.preventDefault()

        try {
            if (isLogin) {
                const result = await signInWithEmailAndPassword(
                    auth,
                    authData.email,
                    authData.password
                )
                setUser(result.user.email)

                navigate(redirectTo)
            } else {
                const result = await createUserWithEmailAndPassword(
                    auth,
                    authData.email,
                    authData.password
                )
                setUser(result.user.email)
                navigate(redirectTo)
            }
        } catch (error) {
            console.log(error.message)
        }
    }

    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider)
            setUser(result.user.email)
            navigate(redirectTo)
        } catch (error) {
            console.log(error.message)
        }
    }

    return (
        <div className="container min-vh-100 d-flex justify-content-center align-items-center">

            <div className="card shadow-lg border-0 rounded-4 p-4"
                style={{ width: "100%", maxWidth: "420px" }}>

                <div className="card-body">

                    <div className="text-center mb-4">
                        <h2 className="fw-bold">
                            {isLogin ? "Welcome Back!" : "Create Account"}
                        </h2>

                        <p className="text-muted">
                            {isLogin
                                ? "Login to your account"
                                : "Sign up to get started"}
                        </p>
                    </div>

                    <form onSubmit={handelSubmit}>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Email Address
                            </label>

                            <input
                                type="email"
                                className="form-control form-control-lg"
                                placeholder="Enter your email"
                                value={authData.email}
                                onChange={(e) => handelChange("email", e)}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control form-control-lg"
                                placeholder="Enter your password"
                                value={authData.password}
                                onChange={(e) => handelChange("password", e)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg w-100 mb-3"
                        >
                            {isLogin ? "Login" : "Sign Up"}
                        </button>

                    </form>

                    <div className="text-center mb-3">
                        <span className="text-muted">OR</span>
                    </div>

                    <button
                        type="button"
                        className="btn btn-outline-dark btn-lg w-100 mb-3"
                        onClick={handleGoogleLogin}
                    >
                        <i className="bi bi-google me-2"></i>
                        Continue with Google
                    </button>

                    <div className="text-center mt-3">
                        <span className="text-muted">
                            {isLogin
                                ? "Don't have an account? "
                                : "Already have an account? "}
                        </span>

                        <button
                            type="button"
                            className="btn btn-link text-decoration-none fw-semibold p-0"
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? "Sign Up" : "Login"}
                        </button>
                    </div>

                    {user && (
                        <div className="alert alert-success mt-4 mb-0 text-center">
                            Welcome, {user}
                        </div>
                    )}

                </div>
            </div>
        </div>
    )
}

export default Auth
