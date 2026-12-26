const mongoose = require("mongoose");

const Movie = require("../models/Movie");
const AppError = require("../utils/AppError");

// GET WATCHLIST
const getWatchlist = async (req, res) => {
    const watchlist = await Movie.find({
        userId: req.user.userId
    });

    res.status(200).json({ watchlist });
};


// ADD MOVIE
const addMovie = async (req, res) => {
    const { imdbID, Title, Year, Type, Poster } = req.body;

    // Validate movie details
    if (
        typeof imdbID !== "string" ||
        !imdbID.trim() ||
        typeof Title !== "string" ||
        !Title.trim()
    ) {
        throw new AppError(
            "Valid movie ID and title are required",
            400
        );
    }

    let movie;

    try {
        movie = await Movie.create({
            userId: req.user.userId,
            imdbID: imdbID.trim(),
            Title: Title.trim(),
            Year,
            Type,
            Poster
        });
    } catch (error) {
        // Handle duplicate movie
        if (error.code === 11000) {
            throw new AppError(
                "Movie already exists in your watchlist",
                409
            );
        }

        throw error;
    }

    const watchlist = await Movie.find({
        userId: req.user.userId
    });

    res.status(201).json({
        message: "Movie added successfully",
        movie,
        watchlist
    });
};


// UPDATE WATCHED STATUS
const updateWatchedStatus = async (req, res) => {
    const { watched } = req.body;

    // Validate watched value
    if (typeof watched !== "boolean") {
        throw new AppError(
            "Watched must be true or false",
            400
        );
    }

    const movie = await Movie.findOneAndUpdate(
        {
            imdbID: req.params.id,
            userId: req.user.userId
        },
        { watched },
        {
            new: true,
            runValidators: true
        }
    );

    if (!movie) {
        throw new AppError("Movie not found", 404);
    }

    const watchlist = await Movie.find({
        userId: req.user.userId
    });

    res.status(200).json({ watchlist });
};


// DELETE MOVIE
const deleteMovie = async (req, res) => {
    const movie = await Movie.findOneAndDelete({
        imdbID: req.params.id,
        userId: req.user.userId
    });

    if (!movie) {
        throw new AppError("Movie not found", 404);
    }

    const watchlist = await Movie.find({
        userId: req.user.userId
    });

    res.status(200).json({
        message: "Movie removed",
        watchlist
    });
};


// GET WATCHLIST STATS
const getWatchlistStats = async (req, res) => {
    const stats = await Movie.aggregate([
        {
            $match: {
                userId: new mongoose.Types.ObjectId(req.user.userId)
            }
        },
        {
            $group: {
                _id: "$watched",
                count: { $sum: 1 }
            }
        },
        {
            $project: {
                _id: 0,
                status: {
                    $cond: {
                        if: "$_id",
                        then: "Watched",
                        else: "Unwatched"
                    }
                },
                total: "$count"
            }
        }
    ]);

    res.status(200).json({ stats });
};


module.exports = {
    getWatchlist,
    addMovie,
    updateWatchedStatus,
    deleteMovie,
    getWatchlistStats
};