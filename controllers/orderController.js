const service = require("../services/orderService");

exports.createOrder = async (req, res, next) => {
  try {
    const order = await service.createOrder(req.user.uid, req.body);
    res.status(201).json(order);
  } catch (err) {
    console.log(err);
  }
};


exports.getCustomerOrders = async (req, res, next) => {
  try {
    res.json(await service.getCustomerOrders());
  } catch (err) {
    console.log(err);
  }
};

exports.getOrders = async (req, res, next) => {
  try {
    res.json(await service.getOrders(req.user.uid));
  } catch (err) {
    console.log(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    res.json(await service.updateOrderStatus(req.params.id, req.body));

  } catch (err) {
    console.log(err);
  }
};