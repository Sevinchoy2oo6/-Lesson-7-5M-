const mongoose = require("mongoose");

const currentYear = new Date().getFullYear();

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Book title is required"],
    minlength: [2, "Book title must be at least 2 characters long"],
    trim: true,
  },
  pages: {
    type: Number,
    required: [true, "Page count is required"],
    min: [1, "Book must have at least 1 page"],
  },
  publishedYear: {
    type: Number,
    required: [true, "Published year is required"],
    min: [1000, "Year is too early"],
    max: [currentYear, `Published year cannot be after ${currentYear}`],
  },
  genre: {
    type: String,
    required: [true, "Genre is required"],
    trim: true,
  },
  authorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Author",
    required: [true, "Author ID is required"],
  },
}, {
  timestamps: true,
  versionKey: false,
});

module.exports = mongoose.model("Book", BookSchema);
  