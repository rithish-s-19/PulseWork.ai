import logger from "../utils/logger.js";

const errorHandler = (err, req, res, next) => {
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
    if (statusCode >= 500) {
        logger.error(err.message, { stack: err.stack, path: req.originalUrl });
    }

    const isProd = process.env.NODE_ENV === "production";
    const message = statusCode >= 500 && isProd
        ? "Internal server error"
        : (err.message || "Internal server error");

    return res.status(statusCode).json({
        success: false,
        message
    });
};

export default errorHandler;
