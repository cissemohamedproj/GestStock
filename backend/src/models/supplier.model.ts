import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";
import { SupplierAttributes } from "../types/supplier.type.js";
import { toLowerCase } from "../shared/format.text.js";


class Supplier extends Model<SupplierAttributes>{
    declare id: number;
    declare name: string;
    declare phone: string;
    declare address: string
}

Supplier.init({
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull:false,
        unique:true,
    },
    name:{
        type: DataTypes.STRING(50),
        allowNull:false,
        validate:{
            notEmpty:{
                msg: "Supplier name is required"
            },
            isNull:{
                msg: "Supplier name mast be define"
            }
        },
        set(value: string){
            return this.setDataValue("name", toLowerCase(value))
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

     address:{
        type: DataTypes.STRING(50),
        allowNull:false,
        validate:{
            notEmpty:{
                msg: "Supplier address is required"
            },
            isNull:{
                msg: "Supplier address mast define"
            }
        },
        set(value: string){
            return this.setDataValue("address", toLowerCase(value))
        },
    },

},{
    sequelize,
    tableName: "suppliers",
    timestamps:true
})

export default Supplier