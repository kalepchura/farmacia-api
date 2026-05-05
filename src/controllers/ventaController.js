import { Venta } from "../models/Venta.js";
import { DetalleVenta } from "../models/DetalleVenta.js";
import { Medicamento } from "../models/Medicamento.js";

export const crearVenta = async (req, res) => {
  try {
    const { detalles } = req.body;

    const venta = await Venta.create();

    for (let item of detalles) {
      const med = await Medicamento.findByPk(item.medicamentoId);

      // 🔴 VALIDAR STOCK
      if (med.stock < item.cantidad) {
        return res.status(400).json({ msg: "Stock insuficiente" });
      }

      await DetalleVenta.create({
        VentaId: venta.id,
        MedicamentoId: item.medicamentoId,
        cantidad: item.cantidad
      });

      // 🔥 DISMINUIR STOCK
      med.stock -= item.cantidad;
      await med.save();
    }

    res.json({ msg: "Venta registrada" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error en venta" });
  }
};