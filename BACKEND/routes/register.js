const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/Schema");

router.post("/api/register", async (req, res) => {
    const { fullname, email, rollnumber, password, branch, graduationyear } = req.body;
    const existingUser = await User.findOne({ $or: [{ email }, { rollnumber }] });
    if (existingUser) {
        return res.status(409).json({ "message": "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newuser = await User.create({
        fullname: fullname,
        email: email,
        rollnumber: rollnumber,
        password: hashedPassword,
        branch: branch,
        graduationyear: graduationyear


    })
    return res.status(201).json({ "message": "User created successfully" });


})
module.exports = router;