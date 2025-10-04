const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, minlength: 3 },
  author: { type: String, required: true, minlength: 3 },
  publishedYear: { type: Number, required: true, min: 1900 },
  available: { type: Boolean, default: true },
});

module.exports = mongoose.model("Book", bookSchema);
