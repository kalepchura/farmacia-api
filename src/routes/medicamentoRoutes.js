import { Router } from "express";
import {
  crearMedicamento,
  listarMedicamentos,
  actualizarMedicamento,
  eliminarMedicamento
} from "../controllers/medicamentoController.js";

import { verificarToken } from "../middleware/authMiddleware.js";
import { verificarRol } from "../middleware/roleMiddleware.js";

const router = Router();

// ADMIN
router.post("/", verificarToken, verificarRol("ADMIN"), crearMedicamento);
router.put("/:id", verificarToken, verificarRol("ADMIN"), actualizarMedicamento);
router.delete("/:id", verificarToken, verificarRol("ADMIN"), eliminarMedicamento);

// TODOS con token
router.get("/", verificarToken, listarMedicamentos);

export default router;