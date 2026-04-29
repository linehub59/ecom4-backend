const service = require("../services/wishlistService");

exports.getWishlist = async (req, res, next) => {
  try {
    res.json(await service.getWishlist());
  } catch (err) {
    next(err);
  }
};

exports.addWishlist = async (req, res, next) => {
  try {
    const item = await service.addWishlist(req.params.id, req.body);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

exports.deleteWishlist = async (req, res, next) => {
  try {
    await service.deleteWishlist(req.params.id);
    res.json({
      message: "Deleted"
    });
  } catch (err) {
    next(err);
  }
};