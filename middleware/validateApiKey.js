const ApiKey = require('../models/ApiKey');

module.exports = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey) return res.status(401).json({ message: 'API Key Required' });

  const valid = await ApiKey.findOne({ key: apiKey, status: 'active' });
  if (!valid) return res.status(401).json({ message: 'Invalid API Key' });

  next();
};
