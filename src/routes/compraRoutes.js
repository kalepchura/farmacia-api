import { Router } from "express";
import { crearCompra } from "../controllers/compraController.js";
import { verificarToken } from "../middleware/authMiddleware.js";
import { verificarRol } from "../middleware/roleMiddleware.js";

const router = Router();

router.post("/", verificarToken, verificarRol("ADMIN", "ALMACEN"), crearCompra);

export default router;