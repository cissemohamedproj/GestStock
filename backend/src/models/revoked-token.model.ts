


import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";

class RevokedToken extends Model {
  declare id: number;
  declare token: string;
  declare expiresAt: Date;
}

RevokedToken.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    token: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "revoked_tokens",
    timestamps: true,
  }
);

export default RevokedToken;