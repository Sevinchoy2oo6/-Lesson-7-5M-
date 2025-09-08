const Book = require('../schema/book.schema.js');

const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find().populate('authorId');
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

const addBook = async (req, res, next) => {
  try {
    const newBook = new Book(req.body);
    const saved = await newBook.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

const getOneBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id).populate('authorId');
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('authorId');
    if (!updated) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book updated', updated });
  } catch (error) {
    next(error);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json({ message: 'Book deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllBooks,
  addBook,
  getOneBook,
  updateBook,
  deleteBook,
};
