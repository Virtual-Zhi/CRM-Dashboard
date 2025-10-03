import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

const AuthPage = () => {
    const [mode, setMode] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://127.0.0.1:8000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            let data = {};
            try {
                data = await res.json();
            } catch {
                data = {};
            }

            if (res.ok && data.idToken) {
                localStorage.setItem("token", data.idToken);
                setError("");
                navigate("/app/dashboard");
            } else {
                setError("Invalid email or password");
                localStorage.removeItem("token");
            }
        } catch (err) {
            setError("Server error: " + err.message);
            localStorage.removeItem("token");
        }
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://127.0.0.1:8000/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            let data = {};
            try {
                data = await res.json();
            } catch {
                data = {};
            }

            if (res.ok && data.idToken) {
                setSuccess("Account created successfully!");
                setError("");
                setTimeout(() => {
                    localStorage.setItem("token", data.idToken);
                    navigate("/app/dashboard");
                }, 1000);
            } else {
                setError(data.detail || "Signup failed");
                setSuccess("");
                localStorage.removeItem("token");
            }
        } catch (err) {
            setError("Server error: " + err.message);
            setSuccess("");
            localStorage.removeItem("token");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const switchToSignup = () => {
        setMode("signup");
        setEmail("");
        setPassword("");
        setError("");
        setSuccess("");
    };

    const switchToLogin = () => {
        setMode("login");
        setEmail("");
        setPassword("");
        setError("");
        setSuccess("");
    };

    return (
        <div className="auth-container">
            <div className="auth-form">
                {mode === "login" ? (
                    <>
                        <h2 className="auth-title">Login</h2>
                        <form onSubmit={handleLogin}>
                            <div className="form-group">
                                <label>Email:</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Password:</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            {error && <div className="error-message">{error}</div>}
                            <button type="submit" className="auth-button">Login</button>
                            <button
                                type="button"
                                className="auth-button secondary"
                                onClick={switchToSignup}
                            >
                                Go to Sign Up
                            </button>
                        </form>
                    </>
                ) : (
                    <>
                        <h2 className="auth-title">Sign Up</h2>
                        <form onSubmit={handleSignUp}>
                            <div className="form-group">
                                <label>Email:</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Password:</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            {error && <div className="error-message">{error}</div>}
                            {success && <div className="success-message">{success}</div>}
                            <button type="submit" className="auth-button">Sign Up</button>
                            <button
                                type="button"
                                className="auth-button secondary"
                                onClick={switchToLogin}
                            >
                                Back to Login
                            </button>
                        </form>
                    </>
                )}
                {localStorage.getItem("token") &&
                    localStorage.getItem("token") !== "undefined" && (
                        <button
                            type="button"
                            className="logout-button"
                            onClick={handleLogout}
                            style={{ marginTop: 20 }}
                        >
                            Logout
                        </button>
                    )}
            </div>
        </div>
    );
};

export default AuthPage;
