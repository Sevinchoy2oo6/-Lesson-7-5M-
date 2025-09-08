const jwt = require('jsonwebtoken');
const User = require('../schema/user.schema');
const BaseError = require('../error/baseError');
const { roles } = require('../config/roles.config');

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      roles: user.roles,
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) throw new BaseError('UserExistsError', 400, 'Email already registered');

    const newUser = new User({ username, email, password });
    await newUser.save();

    const token = generateToken(newUser);
    res.status(201).json({ message: 'User registered', token });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) throw new BaseError('AuthenticationError', 401, 'Invalid email or password');

    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw new BaseError('AuthenticationError', 401, 'Invalid email or password');

    const token = generateToken(user);
    res.status(200).json({ message: 'Login successful', token });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
};
