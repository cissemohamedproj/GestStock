import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";
import { SupplyAttributes } from "../types/supplying.type.js";

class Supplying extends Model<SupplyAttributes> {
  declare id: number;
  declare productId: number;
  declare supplierId: number;
  declare quantity: number;
  declare sellPrice: number;
}

Supplying.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
      unique: true,
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Product Id is required",
        },
        min: {
          args: [1],
          msg: "Product Id cannot be a negative value",
        },
      },
      references: {
        model: "products",
        key: "id",
      },
    },
   

    supplierId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Supplier is required",
        },
        min: {
          args: [1],
          msg: "Supplier cannot be a negative value",
        },
      },
      references: {
        model: "suppliers",
        key: "id",
      },
    },
   

    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: {
          args: [0],
          msg: "Quantity can't be negative value.",
        },
        max: {
          args: [100000],
          msg: "Quantity maximum is 100 000",
        },
      },
    },
    sellPrice: {
      type: DataTypes.DECIMAL(12,2),
      allowNull: false,
      validate: {
        min: {
          args: [0],
          msg: "Sell Price can't be negative value.",
        },
        max: {
          args: [100000],
          msg: "Sel Price maximum is 100 000",
        },
      },
    },
  },
  { sequelize, tableName: "supplyings", timestamps: true },
);

export default Supplying;
