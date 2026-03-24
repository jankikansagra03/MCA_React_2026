import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  categoryName: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50,
    match: /^[A-Za-z\s]+$/,
  },
  categoryStatus: {
    type: String,
    required: true,
    trim: true,
    enum: ["Active", "Inactive", "Deleted"],
    default: "Active",
  },
});

const Category = mongoose.model("Category", categorySchema);
export default Category;
