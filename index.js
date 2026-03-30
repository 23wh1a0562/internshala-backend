require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const internshipRoutes = require("./Routes/internship");
const jobRoutes = require("./Routes/job");
const applicationRoutes = require("./Routes/application");
const adminRoutes = require("./Routes/admin");
const postRoutes = require("./Routes/post");
const friendRoutes = require("./Routes/friend");
const userRoutes = require("./Routes/user");
const chatRoutes = require("./Routes/chat");
const passwordResetRoutes = require("./Routes/passwordReset");
const authRoutes = require("./Routes/auth");
const paymentRoutes = require("./Routes/payment");
const stripePaymentRoutes = require('./Routes/stripePayment');

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.use(express.json());

app.use("/api/internships", internshipRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/application", applicationRoutes);
app.use("/api", adminRoutes);
app.use("/api/posts", postRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/friends", friendRoutes);
app.use("/api/users", userRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/password-reset", passwordResetRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/stripe", stripePaymentRoutes);
app.use("/api/auth", authRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/internarea")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.listen(5000, () => {
    console.log("Server is running on the port 5000");
});
