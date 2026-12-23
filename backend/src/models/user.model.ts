import { DataTypes, Model } from "sequelize";
import { UserAttributes } from "../types/user.type.js";
import sequelize from "../config/database.js";
import { AppError } from "../services/error.service.js";

class User extends Model<UserAttributes> {
  declare id: number;
  declare firstName: string;
  declare lastName: string;
  declare phone: string;
  declare role: "user" | "admin";
  declare email: string;
  declare password: string;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      unique: true,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "First name is required",
        },
        notNull: {
          msg: "First name is required",
        },
      },
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Last name is required",
        },
        notNull: {
          msg: "Last name is required",
        },
      },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
      validate: {
        is: {
          args: /^\d{1,15}$/,
          msg: "Phone number must be in between 1 and 15 digits.",
        },
      },
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      allowNull: false,
      defaultValue: "user",
      validate: {
        isIn: {
          args: [["user", "admin"]],
          msg: "Invalid role.",
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: {
          msg: "Email is required",
        },
        notNull: {
          msg: "Email is required",
        },
        isEmail: {
          msg: "Email must be valid",
        },
        is: {
          args: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          msg: "Email must be valid",
        },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        notNull: true,
        
         isStrongPassword(value: string) {
      if (!/[a-zA-Z]/.test(value) || !/[0-9]/.test(value)) {
        throw new AppError(
          "Password must contain at least one letter and one number"
        );
      }
    },
      },
    },
  },
  {
    sequelize,
    tableName: "users",
    timestamps: true,
    // createdAt: "created_at",
    // updatedAt: "updated_at",
  },
);


export default  User;