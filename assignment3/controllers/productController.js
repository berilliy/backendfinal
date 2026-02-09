var ProductModel = require("../models/product.js")

const create = async (req, res) => {
    try {
        const doc = new  ProductModel({
            title: req.body.title,
            description: req.body.description,
            image: req.body.image,
            price: req.body.price,
            tags: req.body.tags,
        });

        const product = await doc.save();

        res.json(product);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Unable to add product'
        });
    }
};

const getAll = async (req, res) => {
    try {
        const product = await ProductModel.find();

        if (!product) {
            return res.status(404).json({
                message: 'Products not found'
            });
        }

        res.json(product);

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: 'Couldnt access products',
        });
    }
};  

const getById = async (req, res) => {
    try {
        const id = req.params.id

        const product = await ProductModel.findById(id)

        if (product) {
            res.json(product)
        } else {
            res.status(404).json({
                message: "404. ID not found."
            })
        }

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Can't find this product."
        })
    }
}

const deleteById = async (req, res) => {
    try {
        const id = req.params.id

        const product = await ProductModel.findByIdAndDelete(id)

        if (product) {
            res.json({
                message: "Successfully deleted."
            })
        } else {
            res.status(404).json({
                message: "404. ID not found."
            })
        }

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Can't find this product."
        })
    }
}

const updateById = async (req, res) => {
    try {
        const id = req.params.id

        var product = await ProductModel.findById(id)

        if (product) {
            product.title = req.body.title,
            product.description = req.body.description,
            product.image = req.body.image,
            product.price = req.body.price,
            product.tags = req.body.tags,

            await product.save()

            res.json(product)
        } else {
            res.status(404).json({
                message: "404. ID not found."
            })
        }

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Can't find this product."
        })
    }
}

module.exports =  {
    create, 
    getAll,
    getById,
    deleteById,
    updateById
}