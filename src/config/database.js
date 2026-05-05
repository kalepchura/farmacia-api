import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql"
  }
);

export const conectarDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conectado a MySQL ✅");
  } catch (error) {
    console.error("Error de conexión ❌", error);
  }
};