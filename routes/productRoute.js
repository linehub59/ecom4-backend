const router = require("express").Router();
const ctrl = require("../controllers/productController");
const {
  protect
} = require("../middleware/authMiddleware");


//router.use(protect);

router.get("/", ctrl.getProducts);
router.get("/:id", ctrl.getProduct);

router.post("/", ctrl.createProduct);

router.put("/:id", ctrl.updateProduct);

router.delete("/", ctrl.deleteAllProducts);
router.delete("/:id", ctrl.deleteProduct);


module.exports = router;