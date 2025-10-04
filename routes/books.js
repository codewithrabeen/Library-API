const express = require("express");
const Joi = require("joi");
const Book = require("../models/Book");

const router = express.Router();

// Joi Validation Schema
function validateBook(book) {
  const schema = Joi.object({
    title: Joi.string().min(3).required(),
    author: Joi.string().min(3).required(),
    publishedYear: Joi.number().min(1900).required(),
    available: Joi.boolean(),
  });
  return schema.validate(book);
}

// Get all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get book by ID
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
});

// Add new book
router.post("/", async (req, res) => {
  const { error, value } = validateBook(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const book = new Book(value);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: "Error saving book" });
  }
});

// Update book
router.put("/:id", async (req, res) => {
  const { error, value } = validateBook(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const book = await Book.findByIdAndUpdate(req.params.id, value, { new: true });

    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
});

// Delete book
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
});

module.exports = router;
