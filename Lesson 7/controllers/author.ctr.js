const Author = require('../schema/author.schema.js');

// Get all authors
const getAllAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find();
    res.status(200).json(authors);
  } catch (error) {
    next(error);
  }
};

// Add new author 
const addAuthor = async (req, res, next) => {
  try {
    const avatar = req.file ? req.file.path : null;

    const newAuthor = new Author({
      ...req.body,
      avatar,
    });

    const saved = await newAuthor.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

// Get one author by ID
const getOneAuthor = async (req, res, next) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) return res.status(404).json({ message: 'Author not found' });
    res.status(200).json(author);
  } catch (error) {
    next(error);
  }
};

// Update author 
const updateAuthor = async (req, res, next) => {
  try {
    const avatar = req.file ? req.file.path : undefined;

    const updatedData = {
      ...req.body,
      ...(avatar && { avatar }),
    };

    const updated = await Author.findByIdAndUpdate(req.params.id, updatedData, {
      new: true,
      runValidators: true,
    });

    if (!updated) return res.status(404).json({ message: 'Author not found' });
    res.status(200).json({ message: 'Author updated', updated });
  } catch (error) {
    next(error);
  }
};

// Delete author
const deleteAuthor = async (req, res, next) => {
  try {
    const deleted = await Author.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Author not found' });
    res.status(200).json({ message: 'Author deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllAuthors,
  addAuthor,
  getOneAuthor,
  updateAuthor,
  deleteAuthor,
};
