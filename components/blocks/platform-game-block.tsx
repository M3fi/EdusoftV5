"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, ArrowLeft, ArrowRight, ArrowUp, Trophy } from "lucide-react"
import type { MissionBlock, PlatformGameConfig } from "../../types"

interface PlatformGameBlockProps {
  block: MissionBlock
  onComplete: (score: number, answers: any) => void
}

export function PlatformGameBlock({ block, onComplete }: PlatformGameBlockProps) {
  const config = block.config as PlatformGameConfig
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, setGameState] = useState<"playing" | "paused" | "completed" | "failed">("playing")
  const [score, setScore] = useState(0)
  const [collectedItems, setCollectedItems] = useState<string[]>([])
  const [playerPosition, setPlayerPosition] = useState({ x: 50, y: 300 })
  const [isJumping, setIsJumping] = useState(false)
  const [keys, setKeys] = useState<Record<string, boolean>>({})
  const animationRef = useRef<number>()

  // Configuración del juego
  const CANVAS_WIDTH = 800
  const CANVAS_HEIGHT = 400
  const PLAYER_SIZE = 30
  const GRAVITY = 0.8
  const JUMP_FORCE = -15
  const MOVE_SPEED = 5

  // Estado del jugador
  const [player, setPlayer] = useState({
    x: 50,
    y: 300,
    velocityY: 0,
    onGround: false,
  })

  // Datos del nivel (ejemplo para matemáticas)
  const levelData = {
    platforms: [
      { x: 0, y: 350, width: 200, height: 50, type: "normal" as const },
      { x: 250, y: 280, width: 100, height: 20, type: "normal" as const },
      { x: 400, y: 220, width: 100, height: 20, type: "normal" as const },
      { x: 550, y: 160, width: 100, height: 20, type: "normal" as const },
      { x: 700, y: 100, width: 100, height: 20, type: "normal" as const },
    ],
    collectibles: [
      { id: "1", x: 280, y: 250, type: "number" as const, value: "2", collected: false },
      { id: "2", x: 430, y: 190, type: "number" as const, value: "4", collected: false },
      { id: "3", x: 580, y: 130, type: "number" as const, value: "6", collected: false },
      { id: "4", x: 730, y: 70, type: "number" as const, value: "8", collected: false },
    ],
    goal: { x: 750, y: 70 },
  }

  // Manejo de teclas
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys((prev) => ({ ...prev, [e.key]: true }))
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeys((prev) => ({ ...prev, [e.key]: false }))
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [])

  // Lógica del juego
  const updateGame = useCallback(() => {
    if (gameState !== "playing") return

    setPlayer((prevPlayer) => {
      const newPlayer = { ...prevPlayer }

      // Movimiento horizontal
      if (keys["ArrowLeft"] || keys["a"]) {
        newPlayer.x = Math.max(0, newPlayer.x - MOVE_SPEED)
      }
      if (keys["ArrowRight"] || keys["d"]) {
        newPlayer.x = Math.min(CANVAS_WIDTH - PLAYER_SIZE, newPlayer.x + MOVE_SPEED)
      }

      // Salto
      if ((keys["ArrowUp"] || keys["w"] || keys[" "]) && newPlayer.onGround) {
        newPlayer.velocityY = JUMP_FORCE
        newPlayer.onGround = false
        setIsJumping(true)
      }

      // Gravedad
      newPlayer.velocityY += GRAVITY
      newPlayer.y += newPlayer.velocityY

      // Colisión con plataformas
      newPlayer.onGround = false
      for (const platform of levelData.platforms) {
        if (
          newPlayer.x < platform.x + platform.width &&
          newPlayer.x + PLAYER_SIZE > platform.x &&
          newPlayer.y + PLAYER_SIZE > platform.y &&
          newPlayer.y + PLAYER_SIZE < platform.y + platform.height + 10 &&
          newPlayer.velocityY >= 0
        ) {
          newPlayer.y = platform.y - PLAYER_SIZE
          newPlayer.velocityY = 0
          newPlayer.onGround = true
          setIsJumping(false)
        }
      }

      // Límites del canvas
      if (newPlayer.y > CANVAS_HEIGHT) {
        setGameState("failed")
      }

      // Colisión con coleccionables
      levelData.collectibles.forEach((collectible) => {
        if (
          !collectedItems.includes(collectible.id) &&
          newPlayer.x < collectible.x + 20 &&
          newPlayer.x + PLAYER_SIZE > collectible.x &&
          newPlayer.y < collectible.y + 20 &&
          newPlayer.y + PLAYER_SIZE > collectible.y
        ) {
          setCollectedItems((prev) => [...prev, collectible.id])
          setScore((prev) => prev + 10)
        }
      })

      // Verificar si llegó a la meta
      if (
        newPlayer.x < levelData.goal.x + 30 &&
        newPlayer.x + PLAYER_SIZE > levelData.goal.x &&
        newPlayer.y < levelData.goal.y + 30 &&
        newPlayer.y + PLAYER_SIZE > levelData.goal.y &&
        collectedItems.length === levelData.collectibles.length
      ) {
        setGameState("completed")
      }

      return newPlayer
    })
  }, [keys, gameState, collectedItems])

  // Renderizado del juego
  const renderGame = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Limpiar canvas
    ctx.fillStyle = "#87CEEB"
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

    // Dibujar plataformas
    ctx.fillStyle = "#8B4513"
    levelData.platforms.forEach((platform) => {
      ctx.fillRect(platform.x, platform.y, platform.width, platform.height)
    })

    // Dibujar coleccionables
    levelData.collectibles.forEach((collectible) => {
      if (!collectedItems.includes(collectible.id)) {
        ctx.fillStyle = "#FFD700"
        ctx.fillRect(collectible.x, collectible.y, 20, 20)
        ctx.fillStyle = "#000"
        ctx.font = "14px Arial"
        ctx.textAlign = "center"
        ctx.fillText(collectible.value.toString(), collectible.x + 10, collectible.y + 14)
      }
    })

    // Dibujar meta
    ctx.fillStyle = "#00FF00"
    ctx.fillRect(levelData.goal.x, levelData.goal.y, 30, 30)
    ctx.fillStyle = "#000"
    ctx.font = "12px Arial"
    ctx.textAlign = "center"
    ctx.fillText("META", levelData.goal.x + 15, levelData.goal.y + 20)

    // Dibujar jugador
    ctx.fillStyle = isJumping ? "#FF6B6B" : "#4ECDC4"
    ctx.fillRect(player.x, player.y, PLAYER_SIZE, PLAYER_SIZE)

    // Animación del jugador
    ctx.fillStyle = "#000"
    ctx.font = "20px Arial"
    ctx.textAlign = "center"
    ctx.fillText("🏃", player.x + PLAYER_SIZE / 2, player.y + PLAYER_SIZE / 2 + 5)
  }, [player, collectedItems, isJumping])

  // Loop del juego
  useEffect(() => {
    const gameLoop = () => {
      updateGame()
      renderGame()
      animationRef.current = requestAnimationFrame(gameLoop)
    }

    if (gameState === "playing") {
      animationRef.current = requestAnimationFrame(gameLoop)
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [updateGame, renderGame, gameState])

  // Manejar finalización del juego
  useEffect(() => {
    if (gameState === "completed") {
      const finalScore = score + collectedItems.length * 20
      setTimeout(() => {
        onComplete(finalScore, {
          collectedNumbers: collectedItems
            .map((id) => levelData.collectibles.find((c) => c.id === id)?.value)
            .filter(Boolean),
          completionTime: Date.now(),
        })
      }, 2000)
    }
  }, [gameState, score, collectedItems, onComplete])

  const resetGame = () => {
    setPlayer({ x: 50, y: 300, velocityY: 0, onGround: false })
    setScore(0)
    setCollectedItems([])
    setGameState("playing")
  }

  const progress = (collectedItems.length / levelData.collectibles.length) * 100

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {config.title}
          {gameState === "completed" && <CheckCircle className="w-5 h-5 text-green-500" />}
        </CardTitle>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-sm">Puntuación: {score}</span>
            <span className="text-sm">
              Números recolectados: {collectedItems.length}/{levelData.collectibles.length}
            </span>
          </div>
          <Progress value={progress} className="w-32" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <p className="text-gray-600 mb-4">{config.description}</p>
          <p className="text-sm text-blue-600 mb-2">
            🎯 Objetivo: Recolecta todos los números pares en orden y llega a la meta
          </p>
        </div>

        <div className="relative">
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="border-2 border-gray-300 rounded-lg mx-auto block"
            style={{ maxWidth: "100%" }}
          />

          {gameState === "completed" && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
              <div className="bg-white p-6 rounded-lg text-center">
                <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-green-600 mb-2">¡Nivel Completado!</h3>
                <p className="text-gray-600">Puntuación final: {score + collectedItems.length * 20}</p>
              </div>
            </div>
          )}

          {gameState === "failed" && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
              <div className="bg-white p-6 rounded-lg text-center">
                <h3 className="text-xl font-bold text-red-600 mb-2">¡Inténtalo de nuevo!</h3>
                <Button onClick={resetGame}>Reiniciar</Button>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            <ArrowRight className="w-4 h-4" />
            <span>Mover</span>
          </div>
          <div className="flex items-center gap-1">
            <ArrowUp className="w-4 h-4" />
            <span>Saltar</span>
          </div>
          <div className="flex items-center gap-1">
            <span>Espacio</span>
            <span>Saltar</span>
          </div>
        </div>

        {gameState === "playing" && (
          <div className="text-center">
            <Button variant="outline" onClick={() => setGameState("paused")}>
              Pausar
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
