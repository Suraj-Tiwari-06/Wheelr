const mongoose = require("mongoose");

const EnquirySchema = new mongoose.Schema({
  carName: String,
  buyer: String,
  phone: String,
  message: String,
  seller: String
});

module.exports = mongoose.model("Enquiry", EnquirySchema);