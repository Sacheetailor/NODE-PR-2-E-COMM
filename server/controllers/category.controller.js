import Category from "../models/Category.model.js";

export const addCategory = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();

    if (!name) {
      return res.status(400).json({ message: "Category Name Required" });
    }

    const exists = await Category.findOne({ name });

    if (exists) {
      return res.status(400).json({ message: "Category Already Exists" });
    }

    const category = await Category.create({
      name,
      image: req.file?.filename || "",
    });

    res.status(201).json({
      message: "Category Added Successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category Not Found" });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category Not Found" });
    }

    if (req.body.name !== undefined) {
      category.name = String(req.body.name).trim();
    }

    if (req.file) {
      category.image = req.file.filename;
    }

    await category.save();

    res.json({
      message: "Category Updated Successfully",
      category,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category Not Found" });
    }

    res.json({ message: "Category Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
