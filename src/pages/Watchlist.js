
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

  componentDidMount() {
    this.getWatchlist();
  }

  getWatchlist = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        this.props.history.push("/Login");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/watchlist`,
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
        throw new Error(data.message || "Failed to fetch watchlist");
      }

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

  removeFromWatchlist = async (movieId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/api/watchlist/${movieId}`,
        {
          method: "DELETE",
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
        throw new Error(data.message || "Failed to remove movie");
      }

      this.setState({
        watchlist: data.watchlist,
        error: "",
      });
    } catch (error) {
      this.setState({
        error: error.message,
      });
    }
  };

  toggleWatched = async (movie) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/api/watchlist/${movie.imdbID}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            watched: !movie.watched,
          }),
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
        throw new Error(data.message || "Failed to update watched status");
      }

      this.setState({
        watchlist: data.watchlist,
        error: "",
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
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>My Watchlist</h1>

          <Link to="/home" className="btn btn-outline-primary">
            Back to Home
          </Link>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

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
