"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import type { User } from "../types"
import { v4 as uuidv4 } from "uuid"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, username: string, password: string, profileImage?: string | null) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<void>
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simular carga de usuario desde localStorage
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Simular login - en producción sería una llamada a API
      const savedUser = localStorage.getItem("user")
      let mockUser: User

      if (savedUser && JSON.parse(savedUser).email === email) {
        // Si el usuario existe en localStorage, usamos esos datos
        mockUser = JSON.parse(savedUser)
      } else {
        // Si no, creamos un usuario genérico
        mockUser = {
          id: "1",
          email,
          username: email.split("@")[0],
          avatar: null,
          level: 5,
          totalXP: 1250,
          badges: [],
          role: "student",
          preferences: {
            theme: "light",
            language: "es",
            notifications: true,
            soundEffects: true,
            difficulty: "medium",
          },
          createdAt: new Date(),
        }
      }

      setUser(mockUser)
      localStorage.setItem("user", JSON.stringify(mockUser))
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (email: string, username: string, password: string, profileImage?: string | null) => {
    setIsLoading(true)
    try {
      const newUser: User = {
        id: uuidv4(),
        email,
        username,
        avatar: profileImage || null,
        level: 1,
        totalXP: 0,
        badges: [],
        role: "student",
        preferences: {
          theme: "light",
          language: "es",
          notifications: true,
          soundEffects: true,
          difficulty: "easy",
        },
        createdAt: new Date(),
      }

      setUser(newUser)
      localStorage.setItem("user", JSON.stringify(newUser))
      await connection.execute(
        "INSERT INTO users (id, email, username, avatar) VALUES (?, ?, ?, ?)",
        [newUser.id, newUser.email, newUser.username, newUser.avatar]
      )
    } catch (error) {
      console.error("Error al registrar el usuario:", error)
      throw new Error("Error al registrar el usuario")
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  const updateProfile = async (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateProfile,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
