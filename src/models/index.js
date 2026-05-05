import { Compra } from "./Compra.js";
import { DetalleCompra } from "./DetalleCompra.js";
import { Medicamento } from "./Medicamento.js";

import { Venta } from "./Venta.js";
import { DetalleVenta } from "./DetalleVenta.js";

Compra.hasMany(DetalleCompra);
DetalleCompra.belongsTo(Compra);

Medicamento.hasMany(DetalleCompra);
DetalleCompra.belongsTo(Medicamento);s

Venta.hasMany(DetalleVenta);
DetalleVenta.belongsTo(Venta);

Medicamento.hasMany(DetalleVenta);
DetalleVenta.belongsTo(Medicamento);