import React, { Component } from "react";
import { API_KEY } from "../config";

export default class MovieDetails extends Component {
  constructor(props) {
    super(props);

    this.state = {
      movie: null,
      loading: true,
      error: "",
    };
  }

  getMovieDetails = async () => {
    const movieId = this.props.match.params.id;

    try {
      const url = `https://www.omdbapi.com/?i=${movieId}&plot=full&apikey=${API_KEY}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.Response === "True") {
        this.setState({
          movie: data,
          loading: false,
        });
      } else {
        this.setState({
          error: data.Error,
          loading: false,
        });
      }
    } catch (error) {
      this.setState({
        error: "Unable to fetch movie details. Please try again.",
        loading: false,
      });
    }
  };

  componentDidMount() {
    this.getMovieDetails();
  }

  render() {
    const { movie, loading, error } = this.state;

    if (loading) {
      return <h3 className="text-center mt-5">Loading movie details...</h3>;
    }

    if (error) {
      return <div className="alert alert-danger m-4">{error}</div>;
    }

    return (
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-4">
            <img
    src={
        movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster"
    }
    onError={(event) => {
        event.target.onerror = null;
        event.target.src = "https://placehold.co/300x450?text=No+Poster";
    }}
    className="card-img-top"
    alt={movie.Title}
    style={{
        height: "350px",
        objectFit: "cover"
    }}
/>
          </div>

          <div className="col-md-8">
            <h1>{movie.Title}</h1>

            <p className="text-muted">
              {movie.Year} | {movie.Runtime} | {movie.Genre}
            </p>

            <h5>IMDb Rating: ⭐ {movie.imdbRating}</h5>

            <hr />

            <h4>Plot</h4>
            <p>{movie.Plot}</p>

            <h5>Director</h5>
            <p>{movie.Director}</p>

            <h5>Actors</h5>
            <p>{movie.Actors}</p>

            <h5>Language</h5>
            <p>{movie.Language}</p>

            <h5>Awards</h5>
            <p>{movie.Awards}</p>

            <button
              className="btn btn-secondary mt-3"
              onClick={() => this.props.history.goBack()}
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }
}
