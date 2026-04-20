const { verifyToken } = require('../lib/tokens');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization || '';

  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization token required' });
  }

  const token = authHeader.slice(7);

  try {
    req.auth = verifyToken(token);
    return next();
  } catch (err) {
    return res.status(401).json({ message: err.message });
  }
};
