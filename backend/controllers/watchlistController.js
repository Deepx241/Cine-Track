const Movie = require("../models/Movie");
const mongoose = require("mongoose");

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

    if (!imdbID || !Title) {
        const error = new Error("Movie ID and title are required");
        error.statusCode = 400;
        throw error;
    }

    let movie;

    try {
        movie = await Movie.create({
            userId: req.user.userId,
            imdbID,
            Title,
            Year,
            Type,
            Poster
        });
    } catch (error) {
        if (error.code === 11000) {
            const duplicateError = new Error(
                "Movie already exists in your watchlist"
            );
            duplicateError.statusCode = 409;
            throw duplicateError;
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

    if (typeof watched !== "boolean") {
        const error = new Error("Watched must be true or false");
        error.statusCode = 400;
        throw error;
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
        const error = new Error("Movie not found");
        error.statusCode = 404;
        throw error;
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
        const error = new Error("Movie not found");
        error.statusCode = 404;
        throw error;
    }

    const watchlist = await Movie.find({
        userId: req.user.userId
    });

    res.status(200).json({
        message: "Movie removed",
        watchlist
    });
};


module.exports = {
    getWatchlist,
    addMovie,
    updateWatchedStatus,
    deleteMovie,
    getWatchlistStats
};