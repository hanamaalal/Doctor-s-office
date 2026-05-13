const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("DB error:", error);
  }
};

module.exports = connectDB;//connecte le backend a la base de donnee