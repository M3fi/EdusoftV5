"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Home, Trophy, Clock } from "lucide-react"
import type { Mission, MissionBlock, UserProgress } from "../types"
import { QuizBlock } from "./blocks/quiz-block"
import { TextBlock } from "./blocks/text-block"
import { MemoryBlock } from "./blocks/memory-block"
import { DragDropBlock } from "./blocks/drag-drop-block"
import { PlatformGameBlock } from "./blocks/platform-game-block"
import { LabSimulatorBlock } from "./blocks/lab-simulator-block"
import { RhythmGameBlock } from "./blocks/rhythm-game-block"
import { WordBuilderBlock } from "./blocks/word-builder-block"
import { AnimatedStoryBlock } from "./blocks/animated-story-block"

interface MissionPlayerProps {
  mission: Mission
  onExit: () => void
}

export function MissionPlayer({ mission, onExit }: MissionPlayerProps) {
  const [currentBlockIndex, setCurrentBlockIndex] = useState(0)
  const [progress, setProgress] = useState<UserProgress>({
    userId: "current-user",
    missionId: mission.id,
    currentBlockId: mission.blocks[0]?.id,
    completedBlocks: [],
    score: 0,
    timeSpent: 0,
    attempts: 1,
    isCompleted: false,
    answers: {},
  })
  const [startTime] = useState(Date.now())
  const [showResults, setShowResults] = useState(false)
  const [navigationError, setNavigationError] = useState(false)

  // Verificar que los bloques existan y sean válidos
  useEffect(() => {
    if (!mission.blocks || mission.blocks.length === 0) {
      console.error("No hay bloques en esta misión")
      setNavigationError(true)
    }
  }, [mission.blocks])

  // Asegurarse de que el índice actual sea válido
  useEffect(() => {
    if (currentBlockIndex >= mission.blocks.length) {
      console.error("Índice de bloque fuera de rango:", currentBlockIndex, "de", mission.blocks.length)
      setNavigationError(true)
    }
  }, [currentBlockIndex, mission.blocks.length])

  const currentBlock = navigationError ? null : mission.blocks[currentBlockIndex]
  const progressPercentage = (progress.completedBlocks.length / mission.blocks.length) * 100

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        timeSpent: Math.floor((Date.now() - startTime) / 1000),
      }))
    }, 1000)

    return () => clearInterval(interval)
  }, [startTime])

  const handleBlockComplete = useCallback(
    (blockId: string, score: number, answers: any) => {
      setProgress((prev) => {
        // Verificar si el bloque ya está completado para evitar duplicados
        const newCompletedBlocks = prev.completedBlocks.includes(blockId)
          ? prev.completedBlocks
          : [...prev.completedBlocks, blockId]

        const newScore = prev.score + score
        const newAnswers = { ...prev.answers, [blockId]: answers }

        return {
          ...prev,
          completedBlocks: newCompletedBlocks,
          score: newScore,
          answers: newAnswers,
          currentBlockId: blockId,
        }
      })

      // Verificar si es el último bloque de manera segura
      const isLastBlock = currentBlockIndex >= mission.blocks.length - 1

      if (isLastBlock) {
        // Si es el último bloque, completar la misión
        setTimeout(() => {
          setProgress((prev) => ({ ...prev, isCompleted: true, completedAt: new Date() }))
          setShowResults(true)
        }, 1500)
      } else {
        // Si no es el último bloque, avanzar al siguiente de manera segura
        setTimeout(() => {
          setCurrentBlockIndex((prev) => {
            const nextIndex = prev + 1
            if (nextIndex < mission.blocks.length) {
              return nextIndex
            } else {
              console.error("Intento de avanzar más allá del último bloque")
              setNavigationError(true)
              return prev
            }
          })
        }, 1500)
      }
    },
    [currentBlockIndex, mission.blocks.length],
  )

  const goToPreviousBlock = useCallback(() => {
    if (currentBlockIndex > 0) {
      setCurrentBlockIndex((prev) => prev - 1)
    }
  }, [currentBlockIndex])

  const goToNextBlock = useCallback(() => {
    if (currentBlockIndex < mission.blocks.length - 1) {
      setCurrentBlockIndex((prev) => prev + 1)
    }
  }, [currentBlockIndex, mission.blocks.length])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  // Función mejorada para determinar el estado de cada punto de progreso
  const getProgressPointStyle = (index: number) => {
    if (index >= mission.blocks.length) {
      return "bg-gray-300" // Estilo por defecto para índices inválidos
    }

    const blockId = mission.blocks[index].id
    const isCompleted = progress.completedBlocks.includes(blockId)
    const isCurrent = index === currentBlockIndex

    // Prioridad: Actual > Completado > Pendiente
    if (isCurrent) {
      return "bg-blue-600 ring-2 ring-blue-200" // Azul con anillo para el actual
    } else if (isCompleted) {
      return "bg-green-500" // Verde para completados
    } else {
      return "bg-gray-300" // Gris para pendientes
    }
  }

  // Manejar error de navegación
  if (navigationError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Error de Navegación</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Se ha producido un error en la navegación de la misión.</p>
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  // Intentar recuperar yendo al último bloque válido
                  const lastValidIndex = Math.max(0, mission.blocks.length - 1)
                  setCurrentBlockIndex(lastValidIndex)
                  setNavigationError(false)
                }}
                className="flex-1"
              >
                Ir al Último Bloque
              </Button>
              <Button variant="outline" onClick={onExit}>
                Salir
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl">¡Misión Completada!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-xl font-semibold">{mission.title}</h3>
              <p className="text-gray-600">Has completado exitosamente esta misión</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{progress.score}</p>
                <p className="text-sm text-gray-600">Puntos Obtenidos</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">{formatTime(progress.timeSpent)}</p>
                <p className="text-sm text-gray-600">Tiempo Total</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progreso</span>
                <span>100%</span>
              </div>
              <Progress value={100} className="h-3" />
            </div>

            <div className="flex gap-3">
              <Button onClick={onExit} className="flex-1">
                <Home className="w-4 h-4 mr-2" />
                Volver al Dashboard
              </Button>
              <Button variant="outline" onClick={() => window.location.reload()}>
                Repetir Misión
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Verificación de seguridad adicional antes de renderizar el bloque
  if (!currentBlock) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Error al cargar el bloque</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>No se pudo cargar el bloque actual.</p>
            <div className="flex gap-2">
              <Button onClick={onExit} className="flex-1">
                Volver al Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderBlock = (block: MissionBlock) => {
    try {
      switch (block.type) {
        case "text":
          return (
            <TextBlock block={block} onComplete={(score, answers) => handleBlockComplete(block.id, score, answers)} />
          )
        case "quiz":
          return (
            <QuizBlock block={block} onComplete={(score, answers) => handleBlockComplete(block.id, score, answers)} />
          )
        case "memory":
          return (
            <MemoryBlock block={block} onComplete={(score, answers) => handleBlockComplete(block.id, score, answers)} />
          )
        case "drag-drop":
          return (
            <DragDropBlock
              block={block}
              onComplete={(score, answers) => handleBlockComplete(block.id, score, answers)}
            />
          )
        case "platform-game":
          return (
            <PlatformGameBlock
              block={block}
              onComplete={(score, answers) => handleBlockComplete(block.id, score, answers)}
            />
          )
        case "lab-simulator":
          return (
            <LabSimulatorBlock
              block={block}
              onComplete={(score, answers) => handleBlockComplete(block.id, score, answers)}
            />
          )
        case "rhythm-game":
          return (
            <RhythmGameBlock
              block={block}
              onComplete={(score, answers) => handleBlockComplete(block.id, score, answers)}
            />
          )
        case "word-builder":
          return (
            <WordBuilderBlock
              block={block}
              onComplete={(score, answers) => handleBlockComplete(block.id, score, answers)}
            />
          )
        case "animated-story":
          return (
            <AnimatedStoryBlock
              block={block}
              onComplete={(score, answers) => handleBlockComplete(block.id, score, answers)}
            />
          )
        default:
          return (
            <Card>
              <CardContent className="p-8 text-center">
                <p>Tipo de bloque no implementado: {block.type}</p>
              </CardContent>
            </Card>
          )
      }
    } catch (error) {
      console.error("Error al renderizar el bloque:", error)
      return (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-red-600">Error al cargar este bloque. Por favor, intenta nuevamente.</p>
            <Button onClick={onExit} className="mt-4">
              Volver al Dashboard
            </Button>
          </CardContent>
        </Card>
      )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={onExit}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Salir
            </Button>
            <div>
              <h1 className="font-semibold">{mission.title}</h1>
              <p className="text-sm text-gray-500">
                Bloque {currentBlockIndex + 1} de {mission.blocks.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-sm">{formatTime(progress.timeSpent)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-gray-500" />
              <span className="text-sm">{progress.score} pts</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-sm mb-2">
            <span>Progreso</span>
            <span>{Math.round(progressPercentage)}%</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {renderBlock(currentBlock)}

          {/* Navigation - ÚNICA SECCIÓN DE NAVEGACIÓN */}
          <div className="flex justify-between items-center mt-8">
            <Button
              variant="outline"
              onClick={goToPreviousBlock}
              disabled={currentBlockIndex === 0}
              className="min-w-[120px]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Anterior
            </Button>

            {/* Progress Dots - Centrados */}
            <div className="flex items-center gap-3">
              {mission.blocks.map((_, index) => (
                <div
                  key={index}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${getProgressPointStyle(index)}`}
                  title={`Bloque ${index + 1}: ${mission.blocks[index].config.title}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              onClick={goToNextBlock}
              disabled={currentBlockIndex >= mission.blocks.length - 1}
              className="min-w-[120px]"
            >
              Siguiente
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
