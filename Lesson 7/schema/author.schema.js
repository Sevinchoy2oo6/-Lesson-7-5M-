const mongoose = require("mongoose");

const AuthorSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, "Full name is required"],
    minlength: [3, "Full name must be at least 3 characters long"],
    trim: true,
  },
  dateOfBirth: {
    type: Date,
    required: [true, "Date of birth is required"],
  },
  dateOfDeath: {
    type: Date,
    required: false,
  },
  countOfBooks: {
    type: Number,
    default: 0,
    min: [0, "Book count cannot be negative"],
    required: true,
  },
  countOfAudioBooks: {
    type: Number,
    default: 0,
    min: [0, "Audio book count cannot be negative"],
    required: true,
  },
  period: {
    type: String,
    required: [true, "Period is required"],
    trim: true,
  },
  bio: {
    type: String,
    required: [true, "Biography is required"],
    trim: true,
  },
  creativity: {
    type: String,
    required: [true, "Creativity info is required"],
    trim: true,
  },
  region: {
    type: String,
    required: [true, "Region is required"],
    trim: true,
  },
  avatar: {
    type: String,
    required: false,
  },
}, {
  timestamps: true,
  versionKey: false,
});

module.exports = mongoose.model("Author", AuthorSchema);
