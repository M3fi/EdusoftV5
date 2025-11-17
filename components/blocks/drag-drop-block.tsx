"use client"

import type React from "react"

import { useState } from "react"
import { DndContext, type DragEndEvent, useDraggable, useDroppable } from "@dnd-kit/core"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, Undo2, RotateCcw } from "lucide-react"
import type { MissionBlock, DragDropBlockConfig } from "../../types"

interface DragDropBlockProps {
  block: MissionBlock
  onComplete: (score: number, answers: any) => void
}

function DraggableItem({ id, content, image }: { id: string; content: string; image?: string }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id })

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        p-3 bg-white border-2 border-gray-300 rounded-lg cursor-grab active:cursor-grabbing
        ${isDragging ? "opacity-50" : "hover:border-blue-300"}
      `}
    >
      {image && (
        <div className="mb-2 flex justify-center">
          <img
            src={image || "/placeholder.svg"}
            alt={content}
            className="w-16 h-16 object-cover rounded"
            onError={(e) => {
              e.currentTarget.style.display = "none"
            }}
          />
        </div>
      )}
      <div className="text-center text-sm font-medium">{content}</div>
    </div>
  )
}

function DroppableTarget({
  id,
  label,
  image,
  children,
}: { id: string; label: string; image?: string; children?: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={`
        min-h-[120px] p-4 border-2 border-dashed rounded-lg flex flex-col items-center justify-center relative
        ${isOver ? "border-blue-500 bg-blue-50" : "border-gray-300"}
      `}
      style={{
        backgroundImage: image ? `url(${image})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {image && <div className="absolute inset-0 bg-white bg-opacity-75 rounded-lg"></div>}
      <div className="relative z-10 text-center w-full">
        <div className="text-sm font-medium text-gray-600 mb-2">{label}</div>
        <div className="space-y-2">{children}</div>
      </div>
    </div>
  )
}

export function DragDropBlock({ block, onComplete }: DragDropBlockProps) {
  const config = block.config as DragDropBlockConfig
  const [placements, setPlacements] = useState<Record<string, string>>({})
  const [placementHistory, setPlacementHistory] = useState<Record<string, string>[]>([])
  const [isChecked, setIsChecked] = useState(false)
  const [results, setResults] = useState<Record<string, boolean>>({})

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over) {
      // Guardar estado actual en el historial antes de hacer cambios
      setPlacementHistory((prev) => [...prev, placements])

      setPlacements((prev) => ({
        ...prev,
        [active.id]: over.id as string,
      }))
    }
  }

  const handleUndo = () => {
    if (placementHistory.length > 0) {
      const previousState = placementHistory[placementHistory.length - 1]
      setPlacements(previousState)
      setPlacementHistory((prev) => prev.slice(0, -1))
    }
  }

  const handleReset = () => {
    setPlacements({})
    setPlacementHistory([])
    setIsChecked(false)
    setResults({})
  }

  const checkAnswers = () => {
    const newResults: Record<string, boolean> = {}
    let correctCount = 0

    config.items.forEach((item) => {
      const isCorrect = placements[item.id] === item.correctTargetId
      newResults[item.id] = isCorrect
      if (isCorrect) correctCount++
    })

    setResults(newResults)
    setIsChecked(true)

    const score = Math.round((correctCount / config.items.length) * config.points)

    setTimeout(() => {
      onComplete(score, { placements, correctCount, total: config.items.length })
    }, 2000)
  }

  const getItemsInTarget = (targetId: string) => {
    return config.items.filter((item) => placements[item.id] === targetId)
  }

  const unplacedItems = config.items.filter((item) => !placements[item.id])

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{config.title}</CardTitle>
        <p className="text-gray-600">{config.description}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <DndContext onDragEnd={handleDragEnd}>
          {/* Unplaced Items */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Elementos para arrastrar:</h4>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleUndo}
                  disabled={placementHistory.length === 0 || isChecked}
                  className="flex items-center gap-1"
                >
                  <Undo2 className="w-3 h-3" />
                  Deshacer
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleReset}
                  disabled={Object.keys(placements).length === 0}
                  className="flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reiniciar
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {unplacedItems.map((item) => (
                <DraggableItem key={item.id} id={item.id} content={item.content} image={item.image} />
              ))}
            </div>
            {unplacedItems.length === 0 && !isChecked && (
              <div className="text-center py-4 text-gray-500">
                <p className="text-sm">¡Todos los elementos han sido colocados!</p>
                <p className="text-xs">Puedes usar "Deshacer" para hacer cambios</p>
              </div>
            )}
          </div>

          {/* Drop Targets */}
          <div className="space-y-2">
            <h4 className="font-medium">Objetivos:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.targets.map((target) => {
                const itemsInTarget = getItemsInTarget(target.id)

                return (
                  <DroppableTarget key={target.id} id={target.id} label={target.label} image={target.image}>
                    {itemsInTarget.map((item) => (
                      <div
                        key={item.id}
                        className={`
                          p-3 rounded-lg border-2 w-full max-w-sm mx-auto shadow-sm
                          ${
                            isChecked
                              ? results[item.id]
                                ? "bg-green-50 border-green-300 shadow-green-100"
                                : "bg-red-50 border-red-300 shadow-red-100"
                              : "bg-white border-gray-300 shadow-gray-100"
                          }
                        `}
                      >
                        <div className="flex items-center gap-3">
                          {item.image && (
                            <div className="flex-shrink-0">
                              <img
                                src={item.image || "/placeholder.svg"}
                                alt={item.content}
                                className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none"
                                }}
                              />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">{item.content}</div>
                          </div>
                          {isChecked && (
                            <div className="flex-shrink-0">
                              {results[item.id] ? (
                                <CheckCircle className="w-5 h-5 text-green-600" />
                              ) : (
                                <XCircle className="w-5 h-5 text-red-600" />
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </DroppableTarget>
                )
              })}
            </div>
          </div>
        </DndContext>

        <div className="flex justify-center">
          <Button
            onClick={checkAnswers}
            disabled={isChecked || Object.keys(placements).length !== config.items.length}
            size="lg"
          >
            {isChecked ? "Completado" : "Verificar Respuestas"}
          </Button>
        </div>

        {isChecked && (
          <div className="text-center space-y-2 p-4 bg-gray-50 rounded-lg">
            <p className="text-lg font-semibold">
              {Object.values(results).filter(Boolean).length} de {config.items.length} correctas
            </p>
            <p className="text-gray-600">
              Puntuación:{" "}
              {Math.round((Object.values(results).filter(Boolean).length / config.items.length) * config.points)} puntos
            </p>
            {Object.values(results).filter(Boolean).length === config.items.length && (
              <p className="text-green-600 font-medium">¡Perfecto! Todas las respuestas son correctas 🎉</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
