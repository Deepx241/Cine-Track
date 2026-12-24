
import React, { Component } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../config";

export default class Register extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      showPassword: false,
      showConfirmPassword: false,
      loading: false,
      error: "",
      message: "",
    };
  }

  // Handle input changes
  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
      error: "",
      message: "",
    });
  };

  // Calculate password strength
  getPasswordStrength = () => {
    const { password } = this.state;

    if (!password) return 0;

    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    return strength;
  };

  // Register user
  handleSubmit = async (event) => {
    event.preventDefault();

    const { name, email, password, confirmPassword } = this.state;

    if (!name.trim() || !email.trim() || !password) {
      this.setState({ error: "Please fill in all fields." });
      return;
    }

    if (password.length < 8) {
      this.setState({
        error: "Password must contain at least 8 characters.",
      });
      return;
    }

    if (password !== confirmPassword) {
      this.setState({ error: "Passwords do not match." });
      return;
    }

    this.setState({
      loading: true,
      error: "",
      message: "",
    });

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      this.setState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        message: "Account created successfully! You can now log in.",
        loading: false,
      });

    } catch (error) {
      this.setState({
        error: error.message,
        loading: false,
      });
    }
  };

  render() {
    const {
      name,
      email,
      password,
      confirmPassword,
      showPassword,
      showConfirmPassword,
      loading,
      error,
      message,
    } = this.state;

    const strength = this.getPasswordStrength();

    const strengthLabels = [
      "",
      "Weak",
      "Fair",
      "Good",
      "Strong",
    ];

    const strengthColors = [
      "",
      "bg-danger",
      "bg-warning",
      "bg-info",
      "bg-success",
    ];

    const passwordsMatch =
      confirmPassword.length > 0 && password === confirmPassword;

    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">

            <div className="card border-0 shadow-lg">
              <div className="card-body p-4 p-md-5">

                {/* Header */}
                <div className="text-center mb-4">
                  <h2 className="fw-bold">Join MovieFlux</h2>
                  <p className="text-muted">
                    Create an account and manage your movie journey.
                  </p>
                </div>

                {/* Success message */}
                {message && (
                  <div className="alert alert-success" role="alert">
                    {message}
                  </div>
                )}

                {/* Error message */}
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

                <form onSubmit={this.handleSubmit}>

                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-lg"
                      placeholder="Enter your name"
                      value={name}
                      onChange={this.handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-lg"
                      placeholder="you@example.com"
                      value={email}
                      onChange={this.handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Password
                    </label>

                    <div className="input-group input-group-lg">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        className="form-control"
                        placeholder="Create a password"
                        value={password}
                        onChange={this.handleChange}
                        autoComplete="new-password"
                        required
                        minLength="8"
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          this.setState({
                            showPassword: !showPassword,
                          })
                        }
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>

                    {/* Password strength */}
                    {password && (
                      <div className="mt-2">
                        <div className="progress" style={{ height: "6px" }}>
                          <div
                            className={`progress-bar ${strengthColors[strength]}`}
                            style={{ width: `${strength * 25}%` }}
                          />
                        </div>

                        <small className="text-muted">
                          Password strength: {strengthLabels[strength]}
                        </small>

                        <div className="small text-muted mt-1">
                          Use 8+ characters, an uppercase letter,
                          a number and a special character.
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm password */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Confirm Password
                    </label>

                    <div className="input-group input-group-lg">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        className={`form-control ${
                          confirmPassword
                            ? passwordsMatch
                              ? "is-valid"
                              : "is-invalid"
                            : ""
                        }`}
                        placeholder="Enter password again"
                        value={confirmPassword}
                        onChange={this.handleChange}
                        autoComplete="new-password"
                        required
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          this.setState({
                            showConfirmPassword: !showConfirmPassword,
                          })
                        }
                      >
                        {showConfirmPassword ? "Hide" : "Show"}
                      </button>
                    </div>

                    {confirmPassword && (
                      <small
                        className={
                          passwordsMatch
                            ? "text-success"
                            : "text-danger"
                        }
                      >
                        {passwordsMatch
                          ? "Passwords match!"
                          : "Passwords do not match."}
                      </small>
                    )}
                  </div>

                  {/* Register button */}
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100"
                    disabled={
                      loading ||
                      !name.trim() ||
                      !email.trim() ||
                      password.length < 8 ||
                      !passwordsMatch
                    }
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          aria-hidden="true"
                        />
                        Creating Account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </button>
                </form>

                {/* Login link */}
                <div className="text-center mt-4">
                  <span className="text-muted">
                    Already have an account?{" "}
                  </span>

                  <Link to="/login" className="text-decoration-none fw-semibold">
                    Login
                  </Link>
                </div>

              </div>
            </div>

            <p className="text-center text-muted small mt-3">
              Your movie journey starts here.
            </p>

          </div>
        </div>
      </div>
    );
  }
}
