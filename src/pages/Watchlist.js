
import React, { Component } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../config";

export default class Watchlist extends Component {
  constructor(props) {
    super(props);

    this.state = {
      watchlist: [],
      loading: true,
      error: "",
    };
  }

  // Fetch watchlist when component loads
  componentDidMount() {
    this.getWatchlist();
  }

  // Get watchlist from backend
  getWatchlist = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/watchlist`);

      if (!response.ok) {
        throw new Error("Failed to fetch watchlist");
      }

      const data = await response.json();

      this.setState({
        watchlist: data.watchlist,
        loading: false,
      });
    } catch (error) {
      this.setState({
        error: error.message,
        loading: false,
      });
    }
  };

  // Remove movie from watchlist
  removeFromWatchlist = async (movieId) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/watchlist/${movieId}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to remove movie");
      }

      this.setState({
        watchlist: data.watchlist,
      });
    } catch (error) {
      this.setState({
        error: error.message,
      });
    }
  };

  // Toggle watched status
  toggleWatched = async (movie) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/watchlist/${movie.imdbID}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            watched: !movie.watched,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update watched status");
      }

      this.setState({
        watchlist: data.watchlist,
      });
    } catch (error) {
      this.setState({
        error: error.message,
      });
    }
  };

  render() {
    const { watchlist, loading, error } = this.state;

    if (loading) {
      return (
        <div className="container mt-4">
          <h4>Loading watchlist...</h4>
        </div>
      );
    }

    return (
      <div className="container mt-4">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>My Watchlist</h1>

          <Link to="/home" className="btn btn-outline-primary">
            Back to Home
          </Link>
        </div>

        {/* Error message */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Empty watchlist */}
        {watchlist.length === 0 && (
          <div className="text-center mt-5">
            <h3>Your watchlist is empty!</h3>

            <p className="text-muted">
              Add movies from the Home page to see them here.
            </p>

            <Link to="/home" className="btn btn-primary">
              Explore Movies
            </Link>
          </div>
        )}

        {/* Movie cards */}
        <div className="row">
          {watchlist.map((movie) => (
            <div className="col-md-3 col-sm-6 mb-4" key={movie.imdbID}>
              <div className="card h-100 shadow-sm">
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://placehold.co/300x450?text=No+Poster"
                  }
                  onError={(event) => {
                    event.target.onerror = null;
                    event.target.src =
                      "https://placehold.co/300x450?text=No+Poster";
                  }}
                  className="card-img-top"
                  alt={movie.Title}
                  style={{
                    height: "350px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{movie.Title}</h5>

                  <p className="text-muted">{movie.Year}</p>

                  <Link
                    to={`/movie/${movie.imdbID}`}
                    className="btn btn-primary mt-auto"
                  >
                    View Details
                  </Link>

                  {/* Watched status button */}
                  <button
                    className={`btn ${
                      movie.watched
                        ? "btn-success"
                        : "btn-outline-success"
                    } mt-2`}
                    onClick={() => this.toggleWatched(movie)}
                  >
                    {movie.watched ? "Watched ✓" : "Mark as Watched"}
                  </button>

                  {/* Remove button */}
                  <button
                    className="btn btn-danger mt-2"
                    onClick={() => this.removeFromWatchlist(movie.imdbID)}
                  >
                    Remove from Watchlist
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
