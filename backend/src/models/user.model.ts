import { DataTypes, Model } from "sequelize";
import { UserAttributes } from "../types/user.type.js";
import sequelize from "../config/database.js";

class User extends Model<UserAttributes> {
  declare id: number;
  declare firstName: string;
  declare lastName: string;
  declare phone: string;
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
        notEmpty: true,
        notNull: true,
        msg: "First name is required",
      },
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        notNull: true,
        msg: "Last name is required",
      },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
      validate: {
        is: {
          args: /^\+?[1-9]\d{1,14}$/,
          msg: "Phone number must be in E.164 format",
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
        notNull: true,
        isEmail: true,
        msg: "Email must be valid",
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
        len: {
          args: [6, 100],
          msg: "Password must be at least 6 characters long",
        },
        is: {
          args: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/,
          msg: "Password must contain at least one letter and one number",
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