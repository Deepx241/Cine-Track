import React, { Component } from "react";

export default class Login extends Component {
  render() {
    return (
      <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-dark">
        <div className="card shadow-lg" style={{ width: "400px" }}>
          <div className="card-body p-4">
            <h2 className="text-center mb-2">MovieFlux</h2>

            <p className="text-center text-muted mb-4">
              Sign in to explore movies
            </p>

            <form>
              <div className="mb-3">
                <label className="form-label">Email address</label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your password"
                />
              </div>

              <div className="d-grid mb-3">
                <button type="submit" className="btn btn-primary">
                  Login
                </button>
              </div>
            </form>

            <p className="text-center mb-0">
              Don't have an account?{" "}
              <a href="/signup" className="text-decoration-none">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }
}
