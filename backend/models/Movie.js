const mongoose = require("mongoose");

// 1. Define the structure of a movie
const movieSchema = new mongoose.Schema(
    {
        imdbID: {
            type: String,
            required: true,
            unique: true
        },

        Title: {
            type: String,
            required: true
        },

        Year: {
            type: String
        },

        Type: {
            type: String
        },

        Poster: {
            type: String
        }
    },
    {
        timestamps: true
    }
);

// 2. Create a model using the schema
const Movie = mongoose.model("Movie", movieSchema);

// 3. Export the model
module.exports = Movie;