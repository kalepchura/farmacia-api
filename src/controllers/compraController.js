import { Compra } from "../models/Compra.js";
import { DetalleCompra } from "../models/DetalleCompra.js";
import { Medicamento } from "../models/Medicamento.js";

export const crearCompra = async (req, res) => {
  try {
    const { proveedor, detalles } = req.body;

    const compra = await Compra.create({ proveedor });

    for (let item of detalles) {
      await DetalleCompra.create({
        CompraId: compra.id,
        MedicamentoId: item.medicamentoId,
        cantidad: item.cantidad
      });

      // 🔥 AUMENTAR STOCK
      const med = await Medicamento.findByPk(item.medicamentoId);
      med.stock += item.cantidad;
      await med.save();
    }

    res.json({ msg: "Compra registrada" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error en compra" });
  }
};