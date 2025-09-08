const { body } = require('express-validator');

const authorValidationRules = () => {
  return [
    body('fullName')
      .trim()
      .isLength({ min: 3 })
      .withMessage('Full name must be at least 3 characters long')
      .notEmpty()
      .withMessage('Full name is required'),
    body('dateOfBirth')
      .isISO8601()
      .withMessage('Date of birth must be a valid date')
      .notEmpty()
      .withMessage('Date of birth is required'),
    body('dateOfDeath')
      .optional()
      .isISO8601()
      .withMessage('Date of death must be a valid date'),
    body('countOfBooks')
      .isInt({ min: 0 })
      .withMessage('Count of books cannot be negative')
      .notEmpty()
      .withMessage('Count of books is required'),
    body('countOfAudioBooks')
      .isInt({ min: 0 })
      .withMessage('Count of audiobooks cannot be negative')
      .notEmpty()
      .withMessage('Count of audiobooks is required'),
    body('period')
      .trim()
      .notEmpty()
      .withMessage('Period is required'),
    body('bio')
      .trim()
      .notEmpty()
      .withMessage('Biography is required'),
    body('creativity')
      .trim()
      .notEmpty()
      .withMessage('Creativity info is required'),
    body('region')
      .trim()
      .notEmpty()
      .withMessage('Region is required'),
  ];
};

module.exports = {
  authorValidationRules,
};
