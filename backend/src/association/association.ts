import Category from "../models/category.model.js";
import Product from "../models/product.model.js";
import Supplier from "../models/supplier.model.js";
import Supplying from "../models/supplying.model.js";

// -------------------------------------
// Start Association of Product to Category
// -------------------------------------
// Category to many Products
Category.hasMany(Product, {
  foreignKey: "categoryId",
  as: "products",
});

// One Product to One Category
Product.belongsTo(Category, {
  foreignKey: "categoryId",
  as: "category",
});
// -------------------------------------
// End Association of Product to Category
// -------------------------------------

// -------------------------------------
// Start Association of Supplying to Products and Suppliers
// -------------------------------------

Product.hasMany(Supplying, {
  foreignKey: "productId",
  as: "supplyings",
});
Supplying.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});

Supplier.hasMany(Supplying, {
  foreignKey: "supplierId",
  as: "supplyings",
});

Supplying.belongsTo(Supplier, {
  foreignKey: "supplierId",
  as: "supplier",
});

// -------------------------------------
// End Association of Supplying to Products and Suppliers
// -------------------------------------

export { Category, Product, Supplier, Supplying };
