const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema({
  name: String,
  brand: String,
  price: Number,
  city: String,
  fuel: String,
  image: String,
  seller: String,

  vehicleNumber: String,
  year: Number,
  kmsDriven: Number
});

module.exports = mongoose.model("Car", CarSchema);