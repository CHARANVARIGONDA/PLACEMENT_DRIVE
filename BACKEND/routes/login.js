const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/Schema");
const Otp = require("../models/otp");
const sendOtpEmail = require("../utils/sendEmail");
router.post("/api/login", async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // 1. Basic validation
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required." });
        }

        // 2. Check if user exists in database
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password." });
        }

        // 3. Compare entered password with hashed password in DB
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password." });
        }
        const generateotp = Math.floor(100000 + Math.random() * 900000).toString();
        await Otp.deleteMany({ email: email.toLowerCase() });
        const saveotp = await Otp.create({ otp: generateotp, email: email.toLowerCase() });
        await sendOtpEmail(email, generateotp);


        return res.status(200).json({
            message: "OTP sent to your registered email.",
            requireOtp: true,
            email: user.email
        });
    } catch (error) {
        next(error); // Passes to your errorMiddleware!
    }
});

module.exports = router;