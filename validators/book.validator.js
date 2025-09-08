const { body } = require('express-validator');

const currentYear = new Date().getFullYear();

const bookValidationRules = () => {
  return [
    body('title')
      .trim()
      .isLength({ min: 2 })
      .withMessage('Book title must be at least 2 characters long')
      .notEmpty()
      .withMessage('Book title is required'),
    body('pages')
      .isInt({ min: 1 })
      .withMessage('Page count must be at least 1')
      .notEmpty()
      .withMessage('Page count is required'),
    body('publishedYear')
      .isInt({ min: 1000, max: currentYear })
      .withMessage(`Published year must be between 1000 and ${currentYear}`)
      .notEmpty()
      .withMessage('Published year is required'),
    body('genre')
      .trim()
      .notEmpty()
      .withMessage('Genre is required'),
    body('authorId')
      .isMongoId()
      .withMessage('Author ID must be a valid MongoDB ID')
      .notEmpty()
      .withMessage('Author ID is required'),
  ];
};

module.exports = {
  bookValidationRules,
};
