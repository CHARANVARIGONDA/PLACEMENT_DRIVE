const errorMiddleware = (err, req, res, next) => {
    console.error("🔥 Error caught by middleware:", err.message);

    // Mongoose duplicate key error (e.g. duplicate email or rollnumber)
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        return res.status(409).json({
            message: `User with this ${field} already exists.`
        });
    }

    // Mongoose validation error (e.g. minlength or required field failed)
    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map(val => val.message);
        return res.status(400).json({
            message: messages.join(", ")
        });
    }

    // Multer file size limit error
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
            message: "File size must be under 2 MB."
        });
    }

    // Default general server error
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
        message: err.message || "Internal Server Error"
    });
};

module.exports = errorMiddleware;