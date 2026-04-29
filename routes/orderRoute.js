const router = require("express").Router();
const ctrl = require("../controllers/orderController");
const {
  protect
} = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", ctrl.createOrder);

router.get("/admin", ctrl.getCustomerOrders);
router.get("/", ctrl.getOrders);

router.put("/:id", ctrl.updateStatus);

module.exports = router;