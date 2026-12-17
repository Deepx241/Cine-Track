import React, { Component } from "react";
import { Link } from "react-router-dom";
import { API_KEY } from "../config";

export default class Home extends Component {
  constructor(props) {
    super(props);

    this.state = {
      movies: [],
      search: "Avengers",
      loading: false,
      error: "",
      page: 1,
      totalResults: 0,
      watchlist: JSON.parse(localStorage.getItem("watchlist")) || [],
    };
  }

  // Fetch movies from OMDb
  getMovies = async (searchTerm, pageNumber = 1) => {
    this.setState({ loading: true, error: "" });

    try {
      const url = `https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm)}&type=movie&page=${pageNumber}&apikey=${API_KEY}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.Response === "True") {
        this.setState({
          movies: data.Search,
          loading: false,
          page: pageNumber,
          totalResults: Number(data.totalResults),
        });
      } else {
        this.setState({
          movies: [],
          error: data.Error,
          loading: false,
          page: pageNumber,
          totalResults: 0,
        });
      }
    } catch (error) {
      this.setState({
        error: "Something went wrong. Please try again.",
        loading: false,
      });
    }
  };

  // Fetch initial movies
  componentDidMount() {
    this.getMovies(this.state.search, 1);
  }

  // Handle search input
  handleSearch = (event) => {
    this.setState({ search: event.target.value });
  };

  // Handle search form
  handleSubmit = (event) => {
    event.preventDefault();

    if (this.state.search.trim() !== "") {
      this.getMovies(this.state.search.trim(), 1);
    }
  };

  // Go to next page
  handleNext = () => {
    const nextPage = this.state.page + 1;
    this.getMovies(this.state.search, nextPage);
  };

  // Go to previous page
  handlePrevious = () => {
    const previousPage = this.state.page - 1;

    if (previousPage >= 1) {
      this.getMovies(this.state.search, previousPage);
    }
  };

  // Add movie to Watchlist
  addToWatchlist = (movie) => {
    const alreadyAdded = this.state.watchlist.some(
      (item) => item.imdbID === movie.imdbID,
    );

    if (alreadyAdded) {
      alert("Movie already in your watchlist!");
      return;
    }

    const updatedWatchlist = [...this.state.watchlist, movie];

    this.setState({ watchlist: updatedWatchlist }, () => {
      localStorage.setItem("watchlist", JSON.stringify(this.state.watchlist));
    });

    alert("Movie added to watchlist!");
  };

  render() {
    const { movies, loading, error, search, page, totalResults } = this.state;

    const totalPages = Math.ceil(totalResults / 10);

    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>MovieFlux</h1>

          <Link to="/watchlist" className="btn btn-outline-primary">
            My Watchlist ({this.state.watchlist.length})
          </Link>
        </div>

        {/* Search bar */}
        <form onSubmit={this.handleSubmit} className="d-flex mb-4">
          <input
            type="search"
            className="form-control me-2"
            placeholder="Search movies..."
            value={search}
            onChange={this.handleSearch}
          />

          <button className="btn btn-primary" type="submit">
            Search
          </button>
        </form>

        {/* Loading */}
        {loading && <h4 className="text-center">Loading movies...</h4>}

        {/* Error */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Movie cards */}
        <div className="row">
          {!loading &&
            movies.map((movie) => (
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
                      className="btn btn-outline-success mt-2"
                      onClick={() => this.addToWatchlist(movie)}
                    >
                      + Add to Watchlist
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Pagination */}
        {!loading && movies.length > 0 && (
          <div className="d-flex justify-content-between align-items-center my-4">
            <button
              className="btn btn-primary"
              onClick={this.handlePrevious}
              disabled={page === 1}
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              className="btn btn-primary"
              onClick={this.handleNext}
              disabled={page >= totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>
    );
  }
}
