const router = require("express").Router();
const ctrl = require("../controllers/wishlistController");
const {
  protect
} = require("../middleware/authMiddleware");

//router.use(protect);

router.get("/", ctrl.getWishlist);
router.post("/:id", ctrl.addWishlist);
router.delete("/:id", ctrl.deleteWishlist);

module.exports = router;