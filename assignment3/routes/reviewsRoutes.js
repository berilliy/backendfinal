var express = require("express")

const ReviewController = require("../controllers/reviewController.js")
const { userRole } = require("../middleware/checkAuth.js");
const router = express.Router();

router.post('/', userRole, ReviewController.create)
router.get('/product/:productId', ReviewController.getByProduct)

module.exports = router;