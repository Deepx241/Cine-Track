
import React, { Component } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../config";

class Login extends Component {
  constructor(props) {
    super(props);

    this.state = {
      email: "",
      password: "",
      showPassword: false,
      error: "",
      success: "",
      loading: false,
    };
  }

  handleEmailChange = (event) => {
    this.setState({ email: event.target.value });
  };

  handlePasswordChange = (event) => {
    this.setState({ password: event.target.value });
  };

  togglePassword = () => {
    this.setState((previousState) => ({
      showPassword: !previousState.showPassword,
    }));
  };

  handleSubmit = async (event) => {
    event.preventDefault();

    const { email, password } = this.state;

    if (email.trim() === "" || password.trim() === "") {
      this.setState({
        error: "Please enter email and password",
        success: "",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.setState({
        error: "Please enter a valid email",
        success: "",
      });
      return;
    }

    try {
      this.setState({
        error: "",
        success: "",
        loading: true,
      });

      const response = await fetch(
        `${API_BASE_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      this.props.history.push("/home");
    } catch (error) {
      this.setState({
        error: error.message,
      });
    } finally {
      this.setState({
        loading: false,
      });
    }
  };

  render() {
    const {
      email,
      password,
      showPassword,
      error,
      success,
      loading,
    } = this.state;

    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card shadow">
              <div className="card-body p-4">
                <h2 className="text-center mb-4">Login to MovieFlux</h2>

                {error && (
                  <div className="alert alert-danger">{error}</div>
                )}

                {success && (
                  <div className="alert alert-success">{success}</div>
                )}

                <form onSubmit={this.handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email</label>

                    <input
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={this.handleEmailChange}
                      placeholder="Enter email"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>

                    <div className="input-group">
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control"
                        value={password}
                        onChange={this.handlePasswordChange}
                        placeholder="Enter password"
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={this.togglePassword}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                  >
                    {loading ? "Logging in..." : "Login"}
                  </button>
                </form>

                <p className="text-center mt-3 mb-0">
                  Don't have an account?{" "}
                  <Link to="/Signup">Sign up</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;
