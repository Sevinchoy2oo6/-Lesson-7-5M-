const { Router } = require("express");
const {
  getAllBooks,
  addBook,
  getOneBook,
  updateBook,
  deleteBook
} = require("../controllers/book.ctr.js");

const router = Router();

// Get all books
router.get("/", getAllBooks);

// Get one book
router.get("/:id", getOneBook);

// Add new book
router.post("/", addBook);

// Update book
router.put("/:id", updateBook);

// Delete book
router.delete("/:id", deleteBook);

module.exports = router;

