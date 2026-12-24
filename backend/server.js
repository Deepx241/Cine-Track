
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Movie = require("./models/Movie");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.status(200).send("Welcome to MovieFlux Backend");
});

// GET: Fetch all watchlist movies
app.get("/api/watchlist", async (req, res) => {
    try {
        const watchlist = await Movie.find();

        res.status(200).json({
            message: "Watchlist fetched successfully",
            watchlist: watchlist
        });

    } catch (error) {
        console.error("Fetch watchlist error:", error);

        res.status(500).json({
            message: "Server error while fetching watchlist"
        });
    }
});

// PATCH: Update watched status
app.patch("/api/watchlist/:id", async (req, res) => {
    try {
        const movieId = req.params.id;
        const { watched } = req.body;

        if (typeof watched !== "boolean") {
            return res.status(400).json({
                message: "Watched must be true or false"
            });
        }

        const updatedMovie = await Movie.findOneAndUpdate(
            { imdbID: movieId },
            { watched: watched },
            { new: true, runValidators: true }
        );

        if (!updatedMovie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        const watchlist = await Movie.find();

        res.status(200).json({
            message: "Watched status updated",
            movie: updatedMovie,
            watchlist: watchlist
        });

    } catch (error) {
        console.error("Update error:", error);

        res.status(500).json({
            message: "Server error while updating movie"
        });
    }
});


// POST: Add movie to watchlist
app.post("/api/watchlist", async (req, res) => {
    try {
        // Get movie data from frontend
        const movie = req.body;

        // Validate movie
        if (!movie.imdbID || !movie.Title) {
            return res.status(400).json({
                message: "Movie ID and title are required"
            });
        }

        // Save movie in MongoDB
        const savedMovie = await Movie.create(movie);

        // Fetch updated watchlist
        const watchlist = await Movie.find();

        res.status(201).json({
            message: "Movie added successfully",
            movie: savedMovie,
            watchlist: watchlist
        });

    } catch (error) {
        // Duplicate movie handling
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Movie already exists in watchlist"
            });
        }

        console.error("Add movie error:", error);

        res.status(500).json({
            message: "Server error while adding movie"
        });
    }
});

// DELETE: Remove movie from watchlist
app.delete("/api/watchlist/:id", async (req, res) => {
    try {
        // Get movie ID from URL
        const movieId = req.params.id;

        // Find and delete movie from MongoDB
        const deletedMovie = await Movie.findOneAndDelete({
            imdbID: movieId
        });

        // Check if movie exists
        if (!deletedMovie) {
            return res.status(404).json({
                message: "Movie not found in watchlist"
            });
        }

        // Fetch updated watchlist
        const watchlist = await Movie.find();

        res.status(200).json({
            message: "Movie removed successfully",
            watchlist: watchlist
        });

    } catch (error) {
        console.error("Delete movie error:", error);

        res.status(500).json({
            message: "Server error while deleting movie"
        });
    }
});

// Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`MovieFlux backend running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();
