const { body } = require('express-validator');

const userValidationRules = () => {
  return [
    body('username')
      .trim()
      .isLength({ min: 3 })
      .withMessage('Username must be at least 3 characters long')
      .notEmpty()
      .withMessage('Username is required'),
    body('email')
      .trim()
      .isEmail()
      .withMessage('Email must be valid')
      .notEmpty()
      .withMessage('Email is required'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long')
      .notEmpty()
      .withMessage('Password is required'),
    body('role')
      .optional()
      .isIn(['user', 'admin', 'superadmin'])
      .withMessage('Invalid role'),
  ];
};

module.exports = {
  userValidationRules,
};
