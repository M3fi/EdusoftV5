import connection from "../lib/db";

interface LoginCredentials {
  username: string;
  password: string;
}

export async function validateUser({ username, password }: LoginCredentials): Promise<boolean> {
  try {
    const [rows]: any = await connection.execute(
      "SELECT * FROM users WHERE username = ? AND password = ?",
      [username, password]
    );

    return rows.length > 0; // Devuelve true si el usuario existe
  } catch (error) {
    console.error("Error al validar el usuario:", error);
    throw new Error("Error al validar el usuario");
  }
}
