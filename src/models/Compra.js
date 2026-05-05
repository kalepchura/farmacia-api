import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Compra = sequelize.define("Compra", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  proveedor: {
    type: DataTypes.STRING,
    allowNull: false
  }
});