const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const User = require("../models/Schema");
const authMiddleware = require("../middlewares/authMIddleware");

// Ensure BACKEND/uploads directory exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// 1. Configure where & how Multer saves PDFs
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const safeName = file.originalname.replace(/\s+/g, "_");
        cb(null, `${Date.now()}-${safeName}`);
    }
});

// 2. Validate file type (PDF only) and max size (2 MB)
const upload = multer({
    storage,
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            const err = new Error("Only PDF files are allowed!");
            err.statusCode = 400;
            cb(err, false);
        }
    }
});

// 3. Protected Upload Route
router.post("/api/upload-resume", authMiddleware, upload.single("resume"), async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Please select a PDF file to upload." });
        }

        const fileUrl = `http://localhost:${process.env.PORT || 3000}/uploads/${req.file.filename}`;

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            {
                resume: {
                    filename: req.file.originalname,
                    storedName: req.file.filename,
                    size: req.file.size,
                    fileUrl,
                    updatedAt: new Date()
                }
            },
            { new: true }
        ).select("-password");

        return res.status(200).json({
            message: "Resume uploaded successfully!",
            fileUrl,
            resume: updatedUser.resume
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
