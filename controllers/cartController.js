const service = require("../services/cartService");

exports.addToCart = async (req, res, next) => {
  try {
    const item = await service.addToCart(req.user.uid, req.params.id, req.body);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

exports.getCart = async (req, res, next) => {
  try {
    res.json(await service.getCart(req.user.uid));
  } catch (err) {
    next(err);
  }
};

exports.updateCart = async (req, res, next) => {
  try {
    await service.updateCartItem(req.params.id, req.body);
    res.json({
      message: "Updated"
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteCart = async (req, res, next) => {
  try {
    await service.deleteCartItem(req.params.id);
    res.json({
      message: "Deleted"
    });
  } catch (err) {
    next(err);
  }
};