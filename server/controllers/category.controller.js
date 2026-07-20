import Category from "../models/category.model.js";

// Create Category
export const createCategory = async (req, res) => {
    try {

        let { name } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Category Name is Required"
            });
        }

        name = name.trim().toLowerCase();

        const categoryExists = await Category.findOne({ name });

        if (categoryExists) {
            return res.status(409).json({
                message: "Category Already Exists"
            });
        }

        const newCategory = new Category({
            name
        });

        await newCategory.save();

        return res.status(201).json({
            success: true,
            message: "Category Created Successfully",
            category: newCategory
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Get All Categories
export const getAllCategory = async (req, res) => {
    try {

        const categoryList = await Category.find({});

        if (categoryList.length === 0) {
            return res.status(200).json({
                message: "No Categories Found",
                categories: []
            });
        }

        return res.status(200).json({
            totalCategory: categoryList.length,
            categories: categoryList
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Update Category
export const updateCategory = async (req, res) => {
    try {

        const { id } = req.params;
        let { name } = req.body;

        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({
                message: "Category Not Found"
            });
        }

        if (name) {
            category.name = name.trim().toLowerCase();
        }

        await category.save();

        return res.status(200).json({
            success: true,
            message: "Category Updated Successfully",
            category
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Delete Category
export const deleteCategory = async (req, res) => {
    try {

        const { id } = req.params;

        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({
                message: "Category Not Found"
            });
        }

        await category.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Category Removed Successfully"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};