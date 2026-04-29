const router = require("express").Router();
const ctrl = require("../controllers/cartController");
const {
  protect
} = require("../middleware/authMiddleware");

router.use(protect);

router.post("/:id", ctrl.addToCart);
router.get("/", ctrl.getCart);
router.put("/:id", ctrl.updateCart);
router.delete("/:id", ctrl.deleteCart);

module.exports = router;