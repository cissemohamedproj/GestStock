import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";
import { OrderAttributes } from "../types/oder.type.js";

class Order extends Model<OrderAttributes> {
  declare id: number;
  declare userId: number;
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
        model: "customerItems",
        key: "id",
      },
    },
  },
  { sequelize, tableName: "orders", timestamps: true },
);

export default Order;
