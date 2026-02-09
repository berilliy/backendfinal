var mongoose = require("mongoose")

const OrderSchema = new mongoose.Schema({
    buyerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    productIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    }],
}, {
    timestamps: true,
});

module.exports = mongoose.model('Order', OrderSchema)
