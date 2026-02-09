var ReviewModel = require("../models/review.js")

const create = async (req, res) => {
    try {
        const doc = new ReviewModel({
            orderId: req.body.orderId,
            userId: req.userId,
            productId: req.body.productId,
            rating: req.body.rating,
            text: req.body.text,
        });

        const review = await doc.save();

        res.json(review);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Unable to add review'
        });
    }
};

const getByProduct = async (req, res) => {
    try {
        const productId = req.params.productId;
        const reviews = await ReviewModel.find({ productId })
            .populate('userId', 'firstName secondName')
            .sort({ createdAt: -1 });

        res.json(reviews);
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: 'Couldnt access reviews',
        });
    }
};

module.exports = {
    create,
    getByProduct,
};
