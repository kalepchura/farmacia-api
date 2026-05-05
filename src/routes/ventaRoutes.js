import { Router } from "express";
import { crearVenta } from "../controllers/ventaController.js";
import { verificarToken } from "../middleware/authMiddleware.js";
import { verificarRol } from "../middleware/roleMiddleware.js";

const router = Router();

router.post("/", verificarToken, verificarRol("ADMIN", "VENDEDOR"), crearVenta);

export default router;