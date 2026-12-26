
require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const connectDB = require("./config/db");
const User = require("./models/User");
const Movie = require("./models/Movie");
const authMiddleware = require("./middleware/authmiddleware");
const app = express();

app.use(cors());
app.use(express.json());
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
const PORT = process.env.PORT || 5000;

// Check required environment variables
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from .env");
}

// CUSTOM ERROR CLASS
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to MovieFlux Backend!");
});

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new AppError("All fields are required", 400);
  }

  if (password.length < 6) {
    throw new AppError(
      "Password must contain at least 6 characters",
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
  });

  return res.status(201).json({
    message: "Registration successful",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError("Email and password are required", 400);
  }

  const user = await User.findOne({
    email: email.trim().toLowerCase(),
  });

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordCorrect = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = jwt.sign(
    { userId: user._id.toString() },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return res.status(200).json({
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});


//dashboard
app.get(
  "/api/watchlist/stats",
  authMiddleware,
  asyncHandler(async (req, res) => {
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
  })
);
// GET USER WATCHLIST
app.get("/api/watchlist", authMiddleware, async (req, res) => {
  const watchlist = await Movie.find({
    userId: req.user.userId,
  });

  return res.status(200).json({ watchlist });
});

// ADD MOVIE
app.post("/api/watchlist", authMiddleware, async (req, res) => {
  const { imdbID, Title, Year, Type, Poster } = req.body;

  if (!imdbID || !Title) {
    throw new AppError("Movie ID and title are required", 400);
  }

  let movie;

  try {
    movie = await Movie.create({
      userId: req.user.userId,
      imdbID,
      Title,
      Year,
      Type,
      Poster,
    });
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError(
        "Movie already exists in your watchlist",
        409
      );
    }

    throw error;
  }

  const watchlist = await Movie.find({
    userId: req.user.userId,
  });

  return res.status(201).json({
    message: "Movie added successfully",
    movie,
    watchlist,
  });
});

// UPDATE WATCHED STATUS
app.patch("/api/watchlist/:id", authMiddleware, async (req, res) => {
  const { watched } = req.body;

  if (typeof watched !== "boolean") {
    throw new AppError("Watched must be true or false", 400);
  }

  const movie = await Movie.findOneAndUpdate(
    {
      imdbID: req.params.id,
      userId: req.user.userId,
    },
    { watched },
    { new: true, runValidators: true }
  );

  if (!movie) {
    throw new AppError("Movie not found", 404);
  }

  const watchlist = await Movie.find({
    userId: req.user.userId,
  });

  return res.status(200).json({ watchlist });
});

// DELETE MOVIE
app.delete("/api/watchlist/:id", authMiddleware, async (req, res) => {
  const movie = await Movie.findOneAndDelete({
    imdbID: req.params.id,
    userId: req.user.userId,
  });

  if (!movie) {
    throw new AppError("Movie not found", 404);
  }

  const watchlist = await Movie.find({
    userId: req.user.userId,
  });

  return res.status(200).json({
    message: "Movie removed",
    watchlist,
  });
});

// CENTRALIZED ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err.stack || err);

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    message: err.isOperational
      ? err.message
      : "Internal Server Error",
  });
});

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
