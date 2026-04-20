const User = require('../models/user');
const { createToken } = require('../lib/tokens');

const sanitizeUser = user => ({
  _id: user._id,
  name: user.name,
  email: user.email
});

const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'name, email, and password are required' });
  }

  try {
    const existingUser = await User.findOne({ email: email.toLowerCase() }).exec();
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const user = new User({
      name,
      email: email.toLowerCase()
    });
    user.setPassword(password);

    await user.save();

    const token = createToken({
      _id: user._id.toString(),
      email: user.email,
      name: user.name
    });

    return res.status(201).json({
      token,
      user: sanitizeUser(user)
    });
  } catch (err) {
    return res.status(500).json(err);
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'email and password are required' });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() }).exec();

    if (!user || !user.validPassword(password)) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = createToken({
      _id: user._id.toString(),
      email: user.email,
      name: user.name
    });

    return res.status(200).json({
      token,
      user: sanitizeUser(user)
    });
  } catch (err) {
    return res.status(500).json(err);
  }
};

module.exports = {
  register,
  login
};
