const mongoose = require("mongoose");
require("dotenv").config();

const mongoURI = process.env.MONGODB;

const initializeDatabase = () => {
  try {
    mongoose.connect(mongoURI);
    console.log("MongoDB connected successfully.");
  } catch (error) {
    console.log("MongoDB connection error:", error);
  }
};

module.exports = { initializeDatabase };
