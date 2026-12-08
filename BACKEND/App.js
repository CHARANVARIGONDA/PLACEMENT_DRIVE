require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/Schema");
const registerRouter = require("./routes/register");
const errorMiddleware = require("./middlewares/Errormiddleware");
const loginRouter = require("./routes/login");
const verifyOtpRouter = require("./routes/verifyOtp");
const uploadResumeRouter = require("./routes/uploadResume");
const path = require("path");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log("connect to database successfully");
}).catch((error) => {
    console.log(error);
})
app.use(registerRouter);
app.use(loginRouter);
app.use(verifyOtpRouter);
app.use(uploadResumeRouter);
app.use(errorMiddleware);
app.listen(process.env.PORT, () => {

    console.log("Server is running on", process.env.PORT);
})