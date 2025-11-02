const mongoose = require("mongoose");
const express = require("express");
const authRouter = require("./routes/auth");
require("dotenv").config();

const app = express();

app.use(express.json());

if (!process.env.MONGO_DB_URI) {
  console.error("Missing MONGO_DB_URI in environment variables");
  process.exit(1);
}

mongoose
  .connect(process.env.MONGO_DB_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ Error connecting to MongoDB:", err));

app.use("/user", authRouter);

app.get("/health-check", (req, res) => {
  res.json({ message: "Health check endpoint" });
});

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
