var OrderModel = require("../models/order.js")

const create = async (req, res) => {
    try {
        const doc = new OrderModel({
            buyerId: req.userId,
            productIds: req.body.productIds,
        });

        const order = await doc.save();

        res.json(order);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Unable to create order'
        });
    }
};

const getByUser = async (req, res) => {
    try {
        const orders = await OrderModel.find({ buyerId: req.userId })
            .populate('productIds')
            .populate('buyerId');

        if (!orders) {
            return res.status(404).json({
                message: 'Orders not found'
            });
        }

        res.json(orders);

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: 'Couldnt access orders',
        });
    }
};

const getAll = async (req, res) => {
    try {
        const orders = await OrderModel.find()
            .populate('productIds')
            .populate('buyerId');

        if (!orders) {
            return res.status(404).json({
                message: 'Orders not found'
            });
        }

        res.json(orders);

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: 'Couldnt access orders',
        });
    }
};

module.exports = {
    create,
    getByUser,
    getAll,
};
