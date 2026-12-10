const errorHandler = (err, req, res, next) => {
    console.log(err.message);

    // Prevent crash if a response was already sent
    if (res.headersSent) {
        return next(err);
    }

    if (err.name === "MulterError") {
        return res.status(400).json({
            success: false,
            message: err.message,
            rejectedField: err.field
        });
    }

    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid ID format"
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
        message: err.message || "internal server error",
        success: false
    });
};

export default errorHandler;
