const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        minlength: 3,
        required: true
    },
    rollnumber: {
        type: String,
        unique: true,
        required: true,
        minlength: 10,
        maxlength: 10
    },
    email: {
        type: String,
        unique: true,
        required: true,
        minlength: 11,
        maxlength: 30
    },
    password: {
        type: String,
        required: true,
        minlength: 8

    },
    graduationyear: {
        type: Number
    },
    branch: {
        type: String,
        required: true
    },
    resume: {
        filename: String,
        storedName: String,
        size: Number,
        fileUrl: String,
        updatedAt: Date
    }
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);