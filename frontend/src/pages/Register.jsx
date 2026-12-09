
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await axios.post(
        "http://localhost:3000/api/auth/register",
        { name, email, password }
      );

      alert("Registration successful!");

      navigate("/login");

    } catch (error) {
      setError(
        error.response?.data?.message || "Registration failed"
      );
    }
  }

  return (
    <main className="auth-page">
      <div className="form-container">
        <span className="eyebrow">Join our community</span>

        <h1>Create Account</h1>

        <p className="form-subtitle">
          Create your Cookbook account and start sharing your favourite recipes.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>

            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button type="submit" className="btn btn-primary">
            Create Account
          </button>
        </form>

        <p className="form-footer">
          Already have an account?{" "}
          <Link to="/login">Login here</Link>
        </p>
      </div>
    </main>
  );
}

export default Register;
