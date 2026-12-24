import Category from "../models/category.model.js";
import Product from "../models/product.model.js";

Category.hasMany(Product, {
  foreignKey: "categoryId",
  as: "products",
});

Product.belongsTo(Category, {
  foreignKey: "categoryId",
  as: "category",
});

export { Category, Product };
