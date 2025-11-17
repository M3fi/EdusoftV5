"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Music, Volume2 } from "lucide-react"
import type { MissionBlock, RhythmGameConfig } from "../../types"

interface RhythmGameBlockProps {
  block: MissionBlock
  onComplete: (score: number, answers: any) => void
}

export function RhythmGameBlock({ block, onComplete }: RhythmGameBlockProps) {
  const config = block.config as RhythmGameConfig
  const [gameState, setGameState] = useState<"ready" | "playing" | "completed">("ready")
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [hitNotes, setHitNotes] = useState<string[]>([])
  const [missedNotes, setMissedNotes] = useState<string[]>([])
  const intervalRef = useRef<NodeJS.Timeout>()
  const [pressedKeys, setPressedKeys] = useState<Record<string, boolean>>({})

  // Configuración del juego
  const LANES = 4
  const NOTE_SPEED = 2
  const HIT_ZONE_Y = 350
  const PERFECT_THRESHOLD = 20
  const GOOD_THRESHOLD = 40

  // Notas de ejemplo para una canción de escalas musicales
  const songNotes = [
    { time: 1000, lane: 0, type: "normal" as const, value: "Do", id: "1" },
    { time: 1500, lane: 1, type: "normal" as const, value: "Re", id: "2" },
    { time: 2000, lane: 2, type: "normal" as const, value: "Mi", id: "3" },
    { time: 2500, lane: 3, type: "normal" as const, value: "Fa", id: "4" },
    { time: 3000, lane: 0, type: "normal" as const, value: "Sol", id: "5" },
    { time: 3500, lane: 1, type: "normal" as const, value: "La", id: "6" },
    { time: 4000, lane: 2, type: "normal" as const, value: "Si", id: "7" },
    { time: 4500, lane: 3, type: "normal" as const, value: "Do", id: "8" },
    { time: 5000, lane: 1, type: "normal" as const, value: "Re", id: "9" },
    { time: 5500, lane: 2, type: "normal" as const, value: "Mi", id: "10" },
    { time: 6000, lane: 0, type: "normal" as const, value: "Fa", id: "11" },
    { time: 6500, lane: 3, type: "normal" as const, value: "Sol", id: "12" },
  ]

  const laneKeys = ["d", "f", "j", "k"]
  const laneColors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"]

  // Manejo de teclas
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      if (laneKeys.includes(key) && !pressedKeys[key]) {
        setPressedKeys((prev) => ({ ...prev, [key]: true }))
        handleNoteHit(laneKeys.indexOf(key))
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      if (laneKeys.includes(key)) {
        setPressedKeys((prev) => ({ ...prev, [key]: false }))
      }
    }

    if (gameState === "playing") {
      window.addEventListener("keydown", handleKeyDown)
      window.addEventListener("keyup", handleKeyUp)
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [gameState, pressedKeys])

  const handleNoteHit = (lane: number) => {
    const currentNotes = songNotes.filter(
      (note) =>
        note.lane === lane &&
        !hitNotes.includes(note.id) &&
        !missedNotes.includes(note.id) &&
        Math.abs(getNoteY(note) - HIT_ZONE_Y) <= GOOD_THRESHOLD,
    )

    if (currentNotes.length > 0) {
      const closestNote = currentNotes.reduce((closest, note) =>
        Math.abs(getNoteY(note) - HIT_ZONE_Y) < Math.abs(getNoteY(closest) - HIT_ZONE_Y) ? note : closest,
      )

      const distance = Math.abs(getNoteY(closestNote) - HIT_ZONE_Y)
      let points = 0
      let rating = ""

      if (distance <= PERFECT_THRESHOLD) {
        points = 100
        rating = "PERFECT!"
        setCombo((prev) => prev + 1)
      } else if (distance <= GOOD_THRESHOLD) {
        points = 50
        rating = "GOOD"
        setCombo((prev) => prev + 1)
      }

      setScore((prev) => prev + points + combo * 5)
      setHitNotes((prev) => [...prev, closestNote.id])

      // Mostrar feedback visual
      showHitFeedback(lane, rating)
    }
  }

  const showHitFeedback = (lane: number, rating: string) => {
    // Aquí podrías agregar efectos visuales de feedback
    console.log(`Lane ${lane}: ${rating}`)
  }

  const getNoteY = (note: { time: number }) => {
    return ((currentTime - note.time) * NOTE_SPEED) / 10 + 50
  }

  const startGame = () => {
    setGameState("playing")
    setCurrentTime(0)
    setScore(0)
    setCombo(0)
    setHitNotes([])
    setMissedNotes([])

    intervalRef.current = setInterval(() => {
      setCurrentTime((prev) => {
        const newTime = prev + 50

        // Verificar notas perdidas
        songNotes.forEach((note) => {
          if (
            !hitNotes.includes(note.id) &&
            !missedNotes.includes(note.id) &&
            getNoteY({ time: note.time }) > HIT_ZONE_Y + GOOD_THRESHOLD
          ) {
            setMissedNotes((prev) => [...prev, note.id])
            setCombo(0)
          }
        })

        // Verificar si el juego terminó
        if (newTime > Math.max(...songNotes.map((n) => n.time)) + 2000) {
          setGameState("completed")
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
          }
        }

        return newTime
      })
    }, 50)
  }

  useEffect(() => {
    if (gameState === "completed") {
      const accuracy = (hitNotes.length / songNotes.length) * 100
      const finalScore = score + (accuracy > 90 ? 100 : accuracy > 70 ? 50 : 0)

      setTimeout(() => {
        onComplete(finalScore, {
          notesHit: hitNotes.length,
          totalNotes: songNotes.length,
          accuracy: accuracy,
          maxCombo: combo,
          musicalNotes: hitNotes.map((id) => songNotes.find((note) => note.id === id)?.value).filter(Boolean),
        })
      }, 2000)
    }
  }, [gameState, score, hitNotes, combo, onComplete])

  const visibleNotes = songNotes.filter((note) => {
    const y = getNoteY(note)
    return y >= -50 && y <= 450 && !hitNotes.includes(note.id) && !missedNotes.includes(note.id)
  })

  const accuracy = songNotes.length > 0 ? (hitNotes.length / songNotes.length) * 100 : 0

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Music className="w-5 h-5" />
          {config.title}
          {gameState === "completed" && <CheckCircle className="w-5 h-5 text-green-500" />}
        </CardTitle>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-sm">Puntuación: {score}</span>
            <span className="text-sm">Combo: {combo}x</span>
            <span className="text-sm">Precisión: {Math.round(accuracy)}%</span>
          </div>
          <Progress value={accuracy} className="w-32" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <p className="text-gray-600 mb-4">{config.description}</p>
          <p className="text-sm text-blue-600 mb-2">
            🎵 Toca las teclas D, F, J, K cuando las notas lleguen a la línea
          </p>
        </div>

        {gameState === "ready" && (
          <div className="text-center space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Escala Musical: Do Re Mi Fa Sol La Si Do</h4>
              <p className="text-sm text-gray-600">
                Aprende la escala musical tocando las notas en el momento correcto
              </p>
            </div>
            <Button onClick={startGame} size="lg" className="animate-pulse">
              <Volume2 className="w-4 h-4 mr-2" />
              Comenzar Canción
            </Button>
          </div>
        )}

        {gameState === "playing" && (
          <div className="relative bg-gray-900 rounded-lg overflow-hidden" style={{ height: "400px" }}>
            {/* Carriles */}
            {Array.from({ length: LANES }).map((_, lane) => (
              <div
                key={lane}
                className="absolute border-r border-gray-600"
                style={{
                  left: `${(lane * 100) / LANES}%`,
                  width: `${100 / LANES}%`,
                  height: "100%",
                  backgroundColor: pressedKeys[laneKeys[lane]] ? laneColors[lane] + "40" : "transparent",
                }}
              >
                {/* Tecla en la parte inferior */}
                <div
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded border-2 flex items-center justify-center font-bold text-white"
                  style={{
                    backgroundColor: pressedKeys[laneKeys[lane]] ? laneColors[lane] : "rgba(255,255,255,0.2)",
                    borderColor: laneColors[lane],
                  }}
                >
                  {laneKeys[lane].toUpperCase()}
                </div>
              </div>
            ))}

            {/* Línea de golpe */}
            <div className="absolute left-0 right-0 border-t-4 border-yellow-400" style={{ top: `${HIT_ZONE_Y}px` }} />

            {/* Notas cayendo */}
            {visibleNotes.map((note) => {
              const y = getNoteY(note)
              return (
                <div
                  key={note.id}
                  className="absolute w-16 h-8 rounded flex items-center justify-center text-white font-bold text-sm animate-pulse"
                  style={{
                    left: `${(note.lane * 100) / LANES + 100 / LANES / 2 - 8}%`,
                    top: `${y}px`,
                    backgroundColor: laneColors[note.lane],
                    transform: "translateX(-50%)",
                  }}
                >
                  {note.value}
                </div>
              )
            })}

            {/* Efectos de partículas cuando se golpea una nota */}
            {hitNotes.slice(-3).map((noteId, index) => {
              const note = songNotes.find((n) => n.id === noteId)
              if (!note) return null

              return (
                <div
                  key={`effect-${noteId}`}
                  className="absolute text-yellow-400 font-bold animate-ping"
                  style={{
                    left: `${(note.lane * 100) / LANES + 100 / LANES / 2}%`,
                    top: `${HIT_ZONE_Y}px`,
                    transform: "translateX(-50%)",
                  }}
                >
                  ✨
                </div>
              )
            })}
          </div>
        )}

        {gameState === "completed" && (
          <div className="text-center space-y-4 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
            <div className="text-4xl mb-4">🎵</div>
            <h3 className="text-xl font-bold text-purple-600">¡Canción Completada!</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Notas acertadas:</span>
                <div className="font-bold">
                  {hitNotes.length}/{songNotes.length}
                </div>
              </div>
              <div>
                <span className="text-gray-600">Precisión:</span>
                <div className="font-bold">{Math.round(accuracy)}%</div>
              </div>
              <div>
                <span className="text-gray-600">Puntuación:</span>
                <div className="font-bold">{score}</div>
              </div>
              <div>
                <span className="text-gray-600">Combo máximo:</span>
                <div className="font-bold">{combo}x</div>
              </div>
            </div>
            {accuracy > 90 && (
              <div className="text-green-600 font-semibold">🏆 ¡Ejecución Perfecta! Bonus de 100 puntos</div>
            )}
          </div>
        )}

        <div className="flex justify-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: laneColors[0] }}></div>
            <span>D</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: laneColors[1] }}></div>
            <span>F</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: laneColors[2] }}></div>
            <span>J</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: laneColors[3] }}></div>
            <span>K</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
