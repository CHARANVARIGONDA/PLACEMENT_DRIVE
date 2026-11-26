const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Otp = require("../models/otp");
const User = require("../models/Schema");
const authMiddleware = require("../middlewares/authMIddleware");

// 1. Verify OTP, Generate JWT & Set HTTP-Only Cookie
router.post("/api/verify-otp", async (req, res, next) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({ message: "Email and OTP are required." });
        }

        // Check if OTP matches and has not expired
        const verify = await Otp.findOne({ email: email.toLowerCase(), otp: otp.trim() });
        if (!verify) {
            return res.status(400).json({ message: "Invalid or expired OTP." });
        }

        // Delete used OTP
        await Otp.deleteOne({ _id: verify._id });

        // Find user details
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        // Generate secure 7-day JWT Token
        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // Set secure HTTP-Only Cookie
        res.cookie("token", token, {
            httpOnly: true, // Prevents JavaScript from reading the cookie
            secure: false,  // Set to true in production with HTTPS
            sameSite: "lax",// Protects against CSRF
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
        });

        return res.status(200).json({
            message: "OTP verified successfully! Welcome to DriveDesk.",
            user: {
                id: user._id,
                fullname: user.fullname,
                email: user.email,
                rollnumber: user.rollnumber,
                branch: user.branch,
                graduationyear: user.graduationyear
            }
        });
    } catch (error) {
        next(error);
    }
});

// 2. Check Authentication Session (Cookie check)
router.get("/api/check-auth", authMiddleware, (req, res) => {
    return res.status(200).json({
        isAuthenticated: true,
        user: {
            id: req.user._id,
            fullname: req.user.fullname,
            email: req.user.email,
            rollnumber: req.user.rollnumber,
            branch: req.user.branch,
            graduationyear: req.user.graduationyear
        }
    });
});

// 3. Logout & Destroy Cookie
router.post("/api/logout", (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: false
    });
    return res.status(200).json({ message: "Logged out successfully" });
});

module.exports = router;
