const service = require("../services/productService");

exports.getProducts = async (req, res, next) => {
  try {
    res.json(await service.getAllProducts());
  } catch (err) {
    console.log(err);
  }
};

exports.getProduct = async (req, res, next) => {
  try {
    res.json(await service.getProductById(req.params.id));
  } catch (err) {
    console.log(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    res.json(await service.updateProduct(req.params.id, req.body));
  } catch (err) {
    console.log(err);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    res.status(201).json(await service.createProduct(req.body));
  } catch (err) {
    console.log(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    await service.deleteProduct(req.params.id);
    res.json({
      message: "Deleted"
    });
  } catch (err) {
    console.log(err);
  }
};


exports.deleteAllProducts = async (req, res, next) => {
  try {
    res.status(201).json(await service.deleteAllProducts());

  } catch (err) {
    console.log(err);
  }
};