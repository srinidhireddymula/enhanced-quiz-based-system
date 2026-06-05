const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5001;

// CORS
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(cors({
  origin: [frontendUrl, "http://localhost:5173"],
  credentials: true
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DATABASE CONNECTION
const connectDB = async () => {

  try {

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected successfully to host: ${conn.connection.host} 🔥`);

  } catch (error) {

    console.error(`MongoDB connection failed: ${error.message} ❌`);

    process.exit(1);

  }

};

// ROUTES
const quizRoutes = require("./routes/quizRoutes");
const resultRoutes = require("./routes/resultRoutes");
const aiRoutes = require("./routes/aiRoutes");
const authRoutes = require("./routes/authRoutes");

// API ROUTES
app.use("/api/quiz", quizRoutes);
app.use("/api/quizzes", quizRoutes);

app.use("/api/result", resultRoutes);
app.use("/api/results", resultRoutes);

app.use("/api/ai", aiRoutes);

app.use("/api/auth", authRoutes);

// HOME ROUTE
app.get("/", (req, res) => {

  res.json({
    success: true,
    message: "AI Quiz Platform Backend Running 🚀"
  });

});

// 404 HANDLER
app.use((req, res) => {

  res.status(404).json({
    success: false,
    message: "Requested endpoint not found"
  });

});

// ERROR HANDLER
app.use((err, req, res, next) => {

  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: err.message || "Server Error"
  });

});

// START SERVER
const startServer = async () => {

  await connectDB();

  app.listen(PORT, () => {

    console.log(`Server successfully started on port ${PORT} 🚀`);

  });

};

startServer();