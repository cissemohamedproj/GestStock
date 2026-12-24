import { DataTypes, Model } from "sequelize";

import sequelize from "../config/database.js";
import { CategoryAttributes } from "../types/category.type.js";
import { toLowerCase } from "../shared/format.text.js";

class Category extends Model<CategoryAttributes> {
  declare id: number;
  declare name: string;
  declare description?: string;
  declare image?: string;
}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
       unique: true,
      validate: {
        notEmpty: {
          msg: "Category is required",
        },
       
      },
      set(value: string) {
        return this.setDataValue("name", toLowerCase(value));
      },
    },

    description: {
      type: DataTypes.TEXT,
      set(value: string) {
        return this.setDataValue("description", toLowerCase(value));
      },
    },
    image: {
      type: DataTypes.STRING,
    },
  },
  {
    sequelize,
    tableName: "categories",
    timestamps: true,
  },
);

export default Category;
