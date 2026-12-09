const errorHandler = (err, req, res, next) => {
    console.log(err.message);

    // Prevent crash if a response was already sent
    if (res.headersSent) {
        return next(err);
    }

    if (err.name === 'MulterError') {
        return res.status(400).json({
            success: false,
            message: err.message,
            rejectedField: err.field
        });
    }

    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
        message: err.message || "internal server error",
        success: false
    });
}

export default errorHandler;
