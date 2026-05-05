import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const DetalleCompra = sequelize.define("DetalleCompra", {
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});