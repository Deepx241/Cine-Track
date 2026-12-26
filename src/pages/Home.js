
import React, { Component } from "react";
import { Link } from "react-router-dom";
import { API_KEY, API_BASE_URL } from "../config";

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
      year: "",
      type: "movie",
      watchlist: [],
      addingMovieId: "",
    };
  }

  getMovies = async (
    searchTerm,
    pageNumber = 1,
    selectedType = this.state.type,
    selectedYear = this.state.year
  ) => {
    this.setState({ loading: true, error: "" });

    try {
      const yearParam = selectedYear ? `&y=${selectedYear}` : "";

      const url = `https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm)}&type=${selectedType}${yearParam}&page=${pageNumber}&apikey=${API_KEY}`;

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

  componentDidMount() {
    this.getMovies(this.state.search, 1);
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
      });
    } catch (error) {
      console.log("Watchlist error:", error.message);
    }
  };

  handleSearch = (event) => {
    this.setState({ search: event.target.value });
  };

  handleYearChange = (event) => {
    this.setState({ year: event.target.value });
  };

  handleTypeChange = (event) => {
    this.setState({ type: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const searchTerm = this.state.search.trim();

    if (searchTerm !== "") {
      this.getMovies(
        searchTerm,
        1,
        this.state.type,
        this.state.year
      );
    }
  };

  handleNext = () => {
    const nextPage = this.state.page + 1;

    this.getMovies(
      this.state.search,
      nextPage,
      this.state.type,
      this.state.year
    );
  };

  handlePrevious = () => {
    const previousPage = this.state.page - 1;

    if (previousPage >= 1) {
      this.getMovies(
        this.state.search,
        previousPage,
        this.state.type,
        this.state.year
      );
    }
  };

  addToWatchlist = async (movie) => {
    const alreadyAdded = this.state.watchlist.some(
      (item) => item.imdbID === movie.imdbID
    );

    if (alreadyAdded) {
      alert("Movie already in your watchlist!");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      this.props.history.push("/Login");
      return;
    }

    this.setState({ addingMovieId: movie.imdbID });

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/watchlist`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(movie),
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
        throw new Error(data.message || "Failed to add movie");
      }

      this.setState({
        watchlist: data.watchlist,
      });

      alert("Movie added to watchlist!");
    } catch (error) {
      alert(error.message);
    } finally {
      this.setState({ addingMovieId: "" });
    }
  };

  render() {
    const {
      movies,
      loading,
      error,
      search,
      page,
      totalResults,
      year,
      type,
      watchlist,
      addingMovieId,
    } = this.state;

    const totalPages = Math.ceil(totalResults / 10);

    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>MovieFlux</h1>

          <div className="d-flex gap-2">
          <Link to="/dashboard" className="btn btn-primary">
            Dashboard
          </Link>
          <Link to="/watchlist" className="btn btn-outline-primary">
            My Watchlist ({watchlist.length})
          </Link>
        </div>
        </div>

        <form onSubmit={this.handleSubmit} className="mb-4">
          <div className="row g-2">
            <div className="col-md-5">
              <input
                type="search"
                className="form-control"
                placeholder="Search movies..."
                value={search}
                onChange={this.handleSearch}
              />
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={type}
                onChange={this.handleTypeChange}
              >
                <option value="movie">Movies</option>
                <option value="series">Series</option>
                <option value="episode">Episodes</option>
              </select>
            </div>

            <div className="col-md-2">
              <input
                type="number"
                className="form-control"
                placeholder="Year"
                min="1900"
                max="2099"
                value={year}
                onChange={this.handleYearChange}
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-primary w-100" type="submit">
                Search
              </button>
            </div>
          </div>
        </form>

        {loading && <h4 className="text-center">Loading movies...</h4>}

        {error && <div className="alert alert-danger">{error}</div>}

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
                      disabled={addingMovieId === movie.imdbID}
                    >
                      {addingMovieId === movie.imdbID
                        ? "Adding..."
                        : "+ Add to Watchlist"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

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
