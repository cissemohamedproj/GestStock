import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";
import { OrderAttributes, OrderStatus } from "../types/order.type.js";

class Order extends Model<OrderAttributes> {
  declare id: number;
  declare userId: number;
  declare status: typeof OrderStatus;
  declare totalItems: number;
  declare totalAmount: number;
}

Order.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      unique: true,
      allowNull: false,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
      validate: {
        notEmpty: {
          msg: "User Id is required",
        },
        notNull: {
          msg: "User Id is required",
        },
      },
    },
    totalItems: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: {
          args: [1],
          msg: "Order Items cannot be 0",
        },
      },
    },

    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "PENDING",
    },

    totalAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
  },
  { sequelize, tableName: "orders", timestamps: true },
);

export default Order;
