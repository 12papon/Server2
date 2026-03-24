const mongoose = require("mongoose");

const User = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name must required"], trim: true },
    email: {
      type: String,
      required: [true, "Email must given"],
      lowercase: true,
      unique: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "দয়া করে একটি সঠিক ইমেইল দিন",
      ],
    },
    password: { type: String, required: true },
    picture: { type: String },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", User);
