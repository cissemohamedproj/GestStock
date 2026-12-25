import Category from "../models/category.model.js";
import OrderItem from "../models/order-item.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import Supplier from "../models/supplier.model.js";
import Supplying from "../models/supplying.model.js";
import User from "../models/user.model.js";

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

// -------------------------------------
// Start Association of Order to User and OderItems
// -------------------------------------
// User can have many Orders
User.hasMany(Order, {
  foreignKey: "userId",
  as: "orders",
});

Order.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

// Many OrderItem can be associate to One Order
Order.hasMany(OrderItem, {
  foreignKey: "orderId",
  as: "items",
});

OrderItem.belongsTo(Order, {
  foreignKey: "orderId",
  as: "order",
});

// A Product can be buy many times
Product.hasMany(OrderItem, {
  foreignKey: "productId",
  as: "orderItems",
});

OrderItem.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});

// -------------------------------------
// End Association of Order to User and OderItems
// -------------------------------------

export { Category, Product, Supplier, Supplying };
