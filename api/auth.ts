import { NextApiRequest, NextApiResponse } from "next";
import { validateUser } from "../services/auth-service";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Faltan credenciales" });
    }

    try {
      const isValidUser = await validateUser({ username, password });

      if (isValidUser) {
        return res.status(200).json({ message: "Login exitoso" });
      } else {
        return res.status(401).json({ message: "Credenciales inválidas" });
      }
    } catch (error) {
      console.error("Error en el login:", error);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ message: `Método ${req.method} no permitido` });
  }
}
