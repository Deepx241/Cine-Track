
const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    imdbID: {
      type: String,
      required: true,
    },
    Title: {
      type: String,
      required: true,
    },
    Year: String,
    Type: String,
    Poster: String,
    watched: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

movieSchema.index(
  { userId: 1, imdbID: 1 },
  { unique: true }
);

const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;
