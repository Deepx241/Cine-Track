const cors = require("cors");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to MovieFlux Backend");
});

app.listen(5000, () => {
    console.log("MovieFlux backend running on port 5000");
});