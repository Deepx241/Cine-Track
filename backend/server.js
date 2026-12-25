
require("dotenv").config();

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

const PORT = process.env.PORT || 5000;

// Check required environment variables
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from .env");
}

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to MovieFlux Backend!");
});

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    res.status(500).json({
      message: "Registration failed",
    });
  }
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { userId: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Login failed",
    });
  }
});

// GET USER WATCHLIST
app.get("/api/watchlist", authMiddleware, async (req, res) => {
  try {
    const watchlist = await Movie.find({
      userId: req.user.userId,
    });

    res.status(200).json({ watchlist });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch watchlist",
    });
  }
});

// ADD MOVIE
app.post("/api/watchlist", authMiddleware, async (req, res) => {
  try {
    const { imdbID, Title, Year, Type, Poster } = req.body;

    if (!imdbID || !Title) {
      return res.status(400).json({
        message: "Movie ID and title are required",
      });
    }

    const movie = await Movie.create({
      userId: req.user.userId,
      imdbID,
      Title,
      Year,
      Type,
      Poster,
    });

    const watchlist = await Movie.find({
      userId: req.user.userId,
    });

    res.status(201).json({
      message: "Movie added successfully",
      movie,
      watchlist,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Movie already exists in your watchlist",
      });
    }

    res.status(500).json({
      message: "Failed to add movie",
    });
  }
});

// UPDATE WATCHED STATUS
app.patch("/api/watchlist/:id", authMiddleware, async (req, res) => {
  try {
    const { watched } = req.body;

    if (typeof watched !== "boolean") {
      return res.status(400).json({
        message: "Watched must be true or false",
      });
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
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    const watchlist = await Movie.find({
      userId: req.user.userId,
    });

    res.status(200).json({ watchlist });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update movie",
    });
  }
});

// DELETE MOVIE
app.delete("/api/watchlist/:id", authMiddleware, async (req, res) => {
  try {
    const movie = await Movie.findOneAndDelete({
      imdbID: req.params.id,
      userId: req.user.userId,
    });

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    const watchlist = await Movie.find({
      userId: req.user.userId,
    });

    res.status(200).json({
      message: "Movie removed",
      watchlist,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to remove movie",
    });
  }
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
