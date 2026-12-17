import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class Login extends Component {

    constructor(props) {
        super(props);
        this.state = {
            email: "",
            password: "",
            showPassword: false,
            error: "",
            success: ""
        };
    }
    // Handle email input
    handleEmailChange = (event) => {
        this.setState({
            email: event.target.value,
            error: "",
            success: ""
        });
    };
    // Handle password input
    handlePasswordChange = (event) => {
        this.setState({
            password: event.target.value,
            error: "",
            success: ""
        });
    };
    // Show or hide password
    togglePassword = () => {
        this.setState({
            showPassword: !this.state.showPassword
        });
    };
    // Handle form submission
    handleSubmit = (event) => {
        event.preventDefault();

        const { email, password } = this.state;

        if (email.trim() === "" || password.trim() === "") {
            this.setState({
                error: "Please fill in all fields.",
                success: ""
            });
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            this.setState({
                error: "Please enter a valid email address.",
                success: ""
            });
            return;
        }

        if (password.length < 6) {
            this.setState({
                error: "Password must contain at least 6 characters.",
                success: ""
            });
            return;
        }
        //if i is succesffull dont stay at same page,go to home directly hwich is done by history.push() command
        this.props.history.push("/home");   // Navigate to Home after validation
    };

    render() {

        return (
            <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-dark">

                <div className="card shadow-lg" style={{ width: "400px" }}>

                    <div className="card-body p-4">

                        <h2 className="text-center mb-2">
                            MovieFlux
                        </h2>

                        <p className="text-center text-muted mb-4">
                            Sign in to explore movies
                        </p>

                        <form onSubmit={this.handleSubmit}>

                            <div className="mb-3">

                                <label className="form-label">
                                    Email address
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={this.state.email}
                                    onChange={this.handleEmailChange}
                                    autoComplete="username"
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label">
                                    Password
                                </label>

                                <div className="input-group">

                                    <input
                                        type={this.state.showPassword ? "text" : "password"}
                                        className="form-control"
                                        placeholder="Enter your password"
                                        value={this.state.password}
                                        onChange={this.handlePasswordChange}
                                        autoComplete="current-password"
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={this.togglePassword}
                                    >
                                        {this.state.showPassword ? "Hide" : "Show"}
                                    </button>

                                </div>

                            </div>

                            {this.state.error && (
                                <div className="alert alert-danger">
                                    {this.state.error}
                                </div>
                            )}

                            {this.state.success && (
                                <div className="alert alert-success">
                                    {this.state.success}
                                </div>
                            )}

                            <div className="d-grid mb-3">

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    Login
                                </button>

                            </div>

                        </form>

                        <p className="text-center mb-0">
                            Don't have an account?{' '}
                            <Link to="/Signup" className="text-decoration-none">
                                Sign up
                            </Link>
                        </p>

                    </div>
                </div>
            </div>
        );
    }
}export default Login;