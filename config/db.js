const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const res = await mongoose.connect(process.env.MONGODB_URI);

    if (res) {
      console.log("connected");
    }
  } catch (error) {
    console.error("MongoDB Connection failed", error.message);
  }
};

module.exports = connectDB;
