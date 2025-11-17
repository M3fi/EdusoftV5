import type { Mission } from "../types/mission"

// Simulamos una base de datos local usando localStorage
export class MissionStorage {
  private static STORAGE_KEY = "edusoft_missions"
  private static USER_MISSIONS_KEY = "edusoft_user_missions"

  // Obtener todas las misiones (predefinidas + creadas por usuario)
  static getAllMissions(): Mission[] {
    const userMissions = this.getUserMissions()
    // En una app real, aquí también cargaríamos las misiones predefinidas desde la API
    return [...userMissions]
  }

  // Obtener solo las misiones creadas por el usuario
  static getUserMissions(): Mission[] {
    try {
      const stored = localStorage.getItem(this.USER_MISSIONS_KEY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error("Error loading user missions:", error)
      return []
    }
  }

  // Guardar una nueva misión
  static saveMission(mission: Mission): boolean {
    try {
      const userMissions = this.getUserMissions()

      // Verificar si ya existe una misión con el mismo ID
      const existingIndex = userMissions.findIndex((m) => m.id === mission.id)

      if (existingIndex >= 0) {
        // Actualizar misión existente
        userMissions[existingIndex] = {
          ...mission,
          updatedAt: new Date(),
        }
      } else {
        // Agregar nueva misión
        userMissions.push({
          ...mission,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
      }

      localStorage.setItem(this.USER_MISSIONS_KEY, JSON.stringify(userMissions))
      return true
    } catch (error) {
      console.error("Error saving mission:", error)
      return false
    }
  }

  // Obtener una misión específica por ID
  static getMissionById(id: string): Mission | null {
    const allMissions = this.getAllMissions()
    return allMissions.find((m) => m.id === id) || null
  }

  // Eliminar una misión
  static deleteMission(id: string): boolean {
    try {
      const userMissions = this.getUserMissions()
      const filteredMissions = userMissions.filter((m) => m.id !== id)
      localStorage.setItem(this.USER_MISSIONS_KEY, JSON.stringify(filteredMissions))
      return true
    } catch (error) {
      console.error("Error deleting mission:", error)
      return false
    }
  }

  // Publicar/despublicar una misión
  static toggleMissionPublication(id: string): boolean {
    try {
      const userMissions = this.getUserMissions()
      const missionIndex = userMissions.findIndex((m) => m.id === id)

      if (missionIndex >= 0) {
        userMissions[missionIndex].isPublished = !userMissions[missionIndex].isPublished
        userMissions[missionIndex].updatedAt = new Date()
        localStorage.setItem(this.USER_MISSIONS_KEY, JSON.stringify(userMissions))
        return true
      }
      return false
    } catch (error) {
      console.error("Error toggling mission publication:", error)
      return false
    }
  }

  // Limpiar todas las misiones del usuario (para desarrollo/testing)
  static clearUserMissions(): void {
    localStorage.removeItem(this.USER_MISSIONS_KEY)
  }
}
