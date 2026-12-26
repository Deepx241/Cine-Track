const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authmiddleware");

const {
    getWatchlist,
    addMovie,
    updateWatchedStatus,
    deleteMovie,
    getWatchlistStats
} = require("../controllers/watchlistController");

router.get("/stats", authMiddleware, getWatchlistStats);

// GET all movies
router.get("/", authMiddleware, getWatchlist);

// ADD a movie
router.post("/", authMiddleware, addMovie);

// UPDATE watched status
router.patch("/:id", authMiddleware, updateWatchedStatus);

// DELETE a movie
router.delete("/:id", authMiddleware, deleteMovie);

module.exports = router;