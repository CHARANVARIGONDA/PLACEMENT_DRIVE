const jwt = require("jsonwebtoken");
const User = require("../models/Schema");
const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).json({
                isAuthenticated: false,
                message: "Not logged in"
            });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select("-password");
        if (!user) {
            return res.status(401).json({ isAuthenticated: false, message: "User no longer exists" });
        }
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            isAuthenticated: false,
            message: "Session expired or invalid"
        });
    }
};
module.exports = authMiddleware;