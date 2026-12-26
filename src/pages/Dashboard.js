
import React, { Component } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../config";

export default class Dashboard extends Component {
  constructor(props) {
    super(props);

    this.state = {
      stats: [],
      loading: true,
      error: "",
    };
  }

  componentDidMount() {
    this.getStats();
  }

  getStats = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        this.props.history.push("/Login");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/watchlist/stats`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        this.props.history.push("/Login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch statistics");
      }

      this.setState({
        stats: data.stats || [],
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
    const { stats, loading, error } = this.state;

    const watched =
      stats.find((item) => item.status === "Watched")?.total || 0;

    const unwatched =
      stats.find((item) => item.status === "Unwatched")?.total || 0;

    const totalMovies = watched + unwatched;

    const completion =
      totalMovies > 0
        ? Math.round((watched / totalMovies) * 100)
        : 0;

    return (
      <div className="container mt-4 mb-5">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold">My Dashboard</h2>
            <p className="text-muted mb-0">
              Track your MovieFlux watchlist progress.
            </p>
          </div>

          <Link to="/Home" className="btn btn-outline-primary">
            Back to Home
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center my-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading your statistics...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="alert alert-danger">
            {error}
            <button
              className="btn btn-sm btn-outline-danger ms-3"
              onClick={this.getStats}
            >
              Retry
            </button>
          </div>
        )}

        {/* Dashboard Cards */}
        {!loading && !error && (
          <>
            <div className="row g-3">

              {/* Total Movies */}
              <div className="col-md-3 col-sm-6">
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body">
                    <p className="text-muted mb-2">Total Movies</p>
                    <h2 className="fw-bold">{totalMovies}</h2>
                    <span className="text-primary">
                      In your watchlist
                    </span>
                  </div>
                </div>
              </div>

              {/* Watched */}
              <div className="col-md-3 col-sm-6">
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body">
                    <p className="text-muted mb-2">Watched</p>
                    <h2 className="fw-bold text-success">{watched}</h2>
                    <span className="text-success">
                      Movies completed
                    </span>
                  </div>
                </div>
              </div>

              {/* Unwatched */}
              <div className="col-md-3 col-sm-6">
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body">
                    <p className="text-muted mb-2">Unwatched</p>
                    <h2 className="fw-bold text-warning">{unwatched}</h2>
                    <span className="text-warning">
                      Waiting to be watched
                    </span>
                  </div>
                </div>
              </div>

              {/* Completion */}
              <div className="col-md-3 col-sm-6">
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body">
                    <p className="text-muted mb-2">Completion Rate</p>
                    <h2 className="fw-bold text-primary">
                      {completion}%
                    </h2>
                    <span className="text-primary">
                      Watchlist progress
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Progress Section */}
            <div className="card shadow-sm border-0 mt-4">
              <div className="card-body p-4">

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">
                    Watchlist Progress
                  </h5>
                  <span className="fw-bold text-primary">
                    {completion}%
                  </span>
                </div>

                <div
                  className="progress"
                  style={{ height: "12px" }}
                >
                  <div
                    className="progress-bar bg-success"
                    role="progressbar"
                    style={{ width: `${completion}%` }}
                    aria-valuenow={completion}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  />
                </div>

                <div className="d-flex justify-content-between mt-3">
                  <span className="text-success">
                    Watched: {watched}
                  </span>
                  <span className="text-muted">
                    Unwatched: {unwatched}
                  </span>
                </div>

              </div>
            </div>

            {/* Empty Watchlist */}
            {totalMovies === 0 && (
              <div className="alert alert-info mt-4">
                Your watchlist is empty. Add some movies to see your
                statistics!
                <Link to="/Home" className="alert-link ms-2">
                  Explore movies
                </Link>
              </div>
            )}

          </>
        )}

      </div>
    );
  }
}
