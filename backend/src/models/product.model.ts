import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";
import { ProductAttributes } from "../types/product.type.js";
import { toLowerCase } from "../shared/format.text.js";

class Product extends Model<ProductAttributes> {
  declare id: number;
  declare name: string;
  declare price: number;
  declare stock: number;
  declare description?: string;
  declare image?: string;
  declare categoryId: number;
}

Product.init(
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Product name is required",
        },
      },
      set(value: string) {
        return this.setDataValue("name", toLowerCase(value));
      },
    },
    price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      validate: {
        min: {
          args: [0],
          msg: "Price cannot be negative value.",
        },
        max: {
          args: [100000],
          msg: "Price maximum is 100 000",
        },
      },
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: {
          args: [0],
          msg: "Stock can't be negative value.",
        },
        max: {
          args: [100000],
          msg: "Stock maximum is 100 000",
        },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: "",
    },
    image: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: "",
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Category is required",
        },
        min: {
          args: [1],
          msg: "Category cannot be a negative value",
        },
      },
      references: {
        model: "categories",
        key: "id",
      },
    },
  },
  {
    sequelize,
    tableName: "products",
    timestamps: true,
  },
);

export default Product;
