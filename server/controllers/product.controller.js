import Product from "../models/product.model.js";

// Create Product
export const createProduct = async (req, res) => {
    try {

        let {
            name,
            price,
            description,
            image,
            category,
            rating = 0
        } = req.body;

        if (!name || !price || !description || !image || !category) {
            return res.status(400).json({
                message: "Please Fill All Required Fields"
            });
        }

        const newProduct = new Product({
            name: name.trim(),
            price,
            description: description.trim(),
            image,
            category,
            rating
        });

        await newProduct.save();

        return res.status(201).json({
            success: true,
            message: "Product Created Successfully",
            product: newProduct
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Get All Products
export const getAllProducts = async (req, res) => {
    try {

        const productList = await Product.find({})
            .populate("category");

        if (productList.length === 0) {
            return res.status(200).json({
                message: "No Products Available",
                products: []
            });
        }

        return res.status(200).json({
            totalProducts: productList.length,
            products: productList
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Get Product By Id
export const getProductById = async (req, res) => {
    try {

        const { id } = req.params;

        const product = await Product.findById(id)
            .populate("category");

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        return res.status(200).json({
            success: true,
            product
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Update Product
export const updateProduct = async (req, res) => {
    try {

        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        product.name = req.body.name || product.name;
        product.price = req.body.price || product.price;
        product.description = req.body.description || product.description;
        product.image = req.body.image || product.image;
        product.category = req.body.category || product.category;
        product.rating = req.body.rating ?? product.rating;

        await product.save();

        return res.status(200).json({
            success: true,
            message: "Product Updated Successfully",
            product
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Delete Product
export const deleteProduct = async (req, res) => {
    try {

        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        await product.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Product Removed Successfully"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};