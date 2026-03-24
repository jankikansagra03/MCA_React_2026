import Category from "../models/Category.js";


// Create a new category
export const createCategory = async (req, res) => {
  try {
    const { categoryName, categoryStatus } = req.body;

    // Validate input
    if (!categoryName || !categoryStatus) {
      return res.status(400).json({
        success: false,
        message: "Category name and status are required",
      });
    }
    const newCategory = new Category({
      categoryName,
      categoryStatus,
    });
    await newCategory.save();
    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: newCategory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating category",
      error: error.message,
    });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const { search = "" } = req.query;
    const query = search
      ? {
          categoryName: {
            $regex: search,
            $options: "i",
          },
        }
      : {};

    const categories = await Category.find(query).sort({ categoryName: 1 });
    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching categories",
      error: error.message,
    });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }
    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching category",
      error: error.message,
    });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { categoryName, categoryStatus } = req.body;

    if (!categoryName || !categoryStatus) {
      return res.status(400).json({
        success: false,
        message: "Category name and status are required",
      });
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { categoryName, categoryStatus },
      { new: true, runValidators: true },
    );

    if (!updatedCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: updatedCategory,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error updating category",
      error: error.message,
    });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);

    if (!deletedCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error deleting category",
      error: error.message,
    });
  }
};
