require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Temporary watchlist storage
let watchlist = [];

// Welcome route
app.get("/", (req, res) => {
    res.status(200).send("Welcome to MovieFlux Backend");
});

// Get all watchlist movies
app.get("/api/watchlist", (req, res) => {
    res.status(200).json({
        message: "Watchlist fetched successfully",
        watchlist: watchlist
    });
});

// Add movie to watchlist
app.post("/api/watchlist", (req, res) => {
    const movie = req.body;

    if (!movie.imdbID || !movie.Title) {
        return res.status(400).json({
            message: "Movie ID and title are required"
        });
    }

    const alreadyAdded = watchlist.some(
        (item) => item.imdbID === movie.imdbID
    );

    if (alreadyAdded) {
        return res.status(409).json({
            message: "Movie already exists in watchlist"
        });
    }

    watchlist.push(movie);

    res.status(201).json({
        message: "Movie added successfully",
        watchlist: watchlist
    });
});

// Delete movie from watchlist
app.delete("/api/watchlist/:id", (req, res) => {
    const movieId = req.params.id;

    const initialLength = watchlist.length;

    watchlist = watchlist.filter(
        (movie) => movie.imdbID !== movieId
    );

    if (watchlist.length === initialLength) {
        return res.status(404).json({
            message: "Movie not found in watchlist"
        });
    }

    res.status(200).json({
        message: "Movie removed successfully",
        watchlist: watchlist
    });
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