import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const header = req.headers["authorization"];

  if (!header) {
    return res.status(401).json({ msg: "Token requerido" });
  }

  try {
    const token = header.split(" ")[1]; // Bearer TOKEN
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(403).json({ msg: "Token inválido" });
  }
};