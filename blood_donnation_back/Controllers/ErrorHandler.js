function errorHandler(err, req, res, next) {
    let statusCode = 500;
    let errorMessage = 'Internal Server Error: ' + err.message;

    if (err.status) {
        statusCode = err.status;
        errorMessage = err.message;
    }

    res.status(statusCode).json({ error: errorMessage });
}

module.exports = errorHandler;