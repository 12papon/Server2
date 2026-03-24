const mongoose = require("mongoose");

const TestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: [true, "Please enter name"],
      unique: true,
    },
    price: { type: Number, required: true, min: 0 },
    category: [String],
    stock: { type: Number, default: 0, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Test", TestSchema);
