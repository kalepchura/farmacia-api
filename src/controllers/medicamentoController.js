import { Medicamento } from "../models/Medicamento.js";

export const crearMedicamento = async (req, res) => {
  try {
    const data = await Medicamento.create(req.body);
    res.json(data);
  } catch (error) {
    res.status(500).json({ msg: "Error al crear" });
  }
};

export const listarMedicamentos = async (req, res) => {
  const data = await Medicamento.findAll();
  res.json(data);
};

export const actualizarMedicamento = async (req, res) => {
  const { id } = req.params;

  await Medicamento.update(req.body, { where: { id } });

  res.json({ msg: "Actualizado" });
};

export const eliminarMedicamento = async (req, res) => {
  const { id } = req.params;

  await Medicamento.destroy({ where: { id } });

  res.json({ msg: "Eliminado" });
};