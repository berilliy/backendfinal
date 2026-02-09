var express = require("express")

const ProductController = require("../controllers/productController.js")
const { adminRole } = require("../middleware/checkAuth.js");

const router = express.Router();

// PRODUCTS TAB

router.post('/', adminRole, ProductController.create)
router.get('/', ProductController.getAll)
router.get('/:id', ProductController.getById)
router.put('/:id', adminRole, ProductController.updateById)
router.delete('/:id', adminRole, ProductController.deleteById)

module.exports = router;    