import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";
import { OrderItemsAttributes } from "../types/order-item.type.js";

class OrderItem extends Model<OrderItemsAttributes> {
  declare id: number;
  declare customerPrice: number;
  declare quantity: number;
  declare productId: number;
  declare orderId: number;
}

OrderItem.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      unique: true,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: {
          args: [0],
          msg: "Quantity cannot be negative value.",
        },
      },
    },
    customerPrice: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      validate: {
        min: {
          args: [0],
          msg: "Customer Price cannot be negative value.",
        },
        notEmpty: {
          msg: "Customer Price is required.",
        },
        notNull: {
          msg: "Customer Price is required.",
        },
      },
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Product ID is required",
        },
        notEmpty: {
          msg: "Product ID is required",
        },
      },
      references: {
        model: "products",
        key: "id",
      },
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Order ID is required",
        },
        notEmpty: {
          msg: "Order ID is required",
        },
      },
      references: {
        model: "orders",
        key: "id",
      },
    },
  },
  { sequelize, tableName: "order_items", timestamps: true },
);

export default OrderItem;
