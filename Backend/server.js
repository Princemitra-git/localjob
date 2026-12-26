const path = require("path");
const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: __dirname + "/.env" });
const db = require("./db");
const authRoutes = require("./auth");
console.log("AUTH FILE LOADED:", require.resolve("./auth"));

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Test route
app.get("/", (req, res) => {
  res.send("LocalJobs Backend Server is Running!");
});

// Server start
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
