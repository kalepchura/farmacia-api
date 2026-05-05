import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  }
);

// Probar conexión
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conectado a MySQL ✅");
  } catch (error) {
    console.error("Error de conexión ❌", error);
  }
};