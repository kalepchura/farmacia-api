import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import medicamentoRoutes from "./routes/medicamentoRoutes.js";
import compraRoutes from "./routes/compraRoutes.js";
import ventaRoutes from "./routes/ventaRoutes.js";

import { connectDB, sequelize } from "./config/database.js";

dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// rutas
app.use("/api/auth", authRoutes);
app.use("/api/medicamentos", medicamentoRoutes);
app.use("/api/compras", compraRoutes);
app.use("/api/ventas", ventaRoutes);

// ruta base
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// DB
connectDB(); // ✔ CORRECTO
sequelize.sync();

// servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});