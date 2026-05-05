import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const DetalleVenta = sequelize.define("DetalleVenta", {
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});