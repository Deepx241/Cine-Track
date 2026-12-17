
import React, { Component } from "react";
import { Link } from "react-router-dom";

export default class Watchlist extends Component {

    constructor(props) {
        super(props);

        this.state = {
            watchlist: JSON.parse(localStorage.getItem("watchlist")) || []
        };
    }

    // Remove movie from watchlist
    removeFromWatchlist = (movieId) => {

        const updatedWatchlist = this.state.watchlist.filter(
            (movie) => movie.imdbID !== movieId
        );

        this.setState(
            { watchlist: updatedWatchlist },
            () => {
                localStorage.setItem(
                    "watchlist",
                    JSON.stringify(this.state.watchlist)
                );
            }
        );
    };

    render() {

        const { watchlist } = this.state;

        return (

            <div className="container mt-4">

                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h1>My Watchlist</h1>

                    <Link to="/home" className="btn btn-outline-primary">
                        Back to Home
                    </Link>

                </div>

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

                        <div
                            className="col-md-3 col-sm-6 mb-4"
                            key={movie.imdbID}
                        >

                            <div className="card h-100 shadow-sm">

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

                                <div className="card-body d-flex flex-column">

                                    <h5 className="card-title">
                                        {movie.Title}
                                    </h5>

                                    <p className="text-muted">
                                        {movie.Year}
                                    </p>

                                    <Link
                                        to={`/movie/${movie.imdbID}`}
                                        className="btn btn-primary mt-auto"
                                    >
                                        View Details
                                    </Link>

                                    <button
                                        className="btn btn-danger mt-2"
                                        onClick={() =>
                                            this.removeFromWatchlist(movie.imdbID)
                                        }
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
