var express = require("express")

const OrderController = require("../controllers/orderController.js")
const { userRole, adminRole } = require("../middleware/checkAuth.js");

const router = express.Router();

router.post('/', userRole, OrderController.create)
router.get('/myorders', userRole, OrderController.getByUser)
router.get('/all', adminRole, OrderController.getAll)

module.exports = router;
