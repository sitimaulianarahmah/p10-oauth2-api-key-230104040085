const Product = require('../models/Product');

exports.getPublicProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};
