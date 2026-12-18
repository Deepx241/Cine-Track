const http = require("http");

const server = http.createServer((req, res) => {

    console.log("Method:", req.method);
    console.log("URL:", req.url);

    if (req.method === "GET" && req.url === "/") {
        res.end("Welcome to MovieFlux");
    }

    else if (req.method === "GET" && req.url === "/movies") {
        res.end("Here are all the movies");
    }

    else {
        res.statusCode = 404;
        res.end("Route not found");
    }

});

server.listen(5000, () => {
    console.log("MovieFlux server running on port 5000");
});