require("dotenv").config();

const express = require("express");
const cors = require("cors");
const errorMiddleware = require("./middleware/errorMiddleware");
const connectDB = require("./config/db");
const { apiLimiter } = require("./middleware/rateLimitMiddleware");
const authRoutes = require("./routes/authRoutes");
const watchlistRoutes = require("./routes/watchlistRoutes");
const helmet = require("helmet");
const app = express();

const PORT = process.env.PORT || 5000;

// Check required environment variables
if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from .env");
}

// Global middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use("/api", apiLimiter);
// API routes
app.use("/api/auth", authRoutes);
app.use("/api/watchlist", watchlistRoutes);
// Home route
app.get("/", (req, res) => {
    res.send("Welcome to MovieFlux Backend!");
});
app.use(errorMiddleware);

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();