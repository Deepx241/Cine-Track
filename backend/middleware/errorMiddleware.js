const errorMiddleware = (err, req, res, next) => {

    console.error(err.stack || err);

    // Check if response was already sent
    if (res.headersSent) {
        return next(err);
    }

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        message: err.isOperational
            ? err.message
            : "Internal Server Error"
    });
};

module.exports = errorMiddleware;