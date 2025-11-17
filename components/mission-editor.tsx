"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Plus, Trash2, Eye } from "lucide-react"
import { BlockEditor } from "./block-editor"
import { MissionPreview } from "./mission-preview"
import { MissionStorage } from "../lib/mission-storage"
import type { Mission, MissionBlock } from "../types/mission"

interface MissionEditorProps {
  onExit: () => void
  existingMission?: Mission
}

export function MissionEditor({ onExit, existingMission }: MissionEditorProps) {
  const [mission, setMission] = useState<Partial<Mission>>(
    existingMission || {
      title: "",
      description: "",
      subject: "",
      educationalLevel: "",
      estimatedTime: 15,
      difficulty: "beginner",
      blocks: [],
      tags: [],
      points: 0,
      isPublished: false,
    },
  )

  const [selectedBlock, setSelectedBlock] = useState<MissionBlock | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [editingBlockIndex, setEditingBlockIndex] = useState<number | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const subjects = [
    { value: "science", label: "Ciencias" },
    { value: "math", label: "Matemáticas" },
    { value: "history", label: "Historia" },
    { value: "geography", label: "Geografía" },
    { value: "languages", label: "Idiomas" },
    { value: "literature", label: "Literatura" },
    { value: "art", label: "Arte" },
    { value: "civics", label: "Educación Cívica" },
  ]

  const educationalLevels = [
    { value: "primaria-inicial", label: "Primaria Inicial (6-8 años)" },
    { value: "primaria-media", label: "Primaria Media (9-11 años)" },
    { value: "primaria-superior", label: "Primaria Superior (12-14 años)" },
    { value: "secundaria", label: "Secundaria (15-18 años)" },
  ]

  const addBlock = (type: MissionBlock["type"]) => {
    const newBlock: MissionBlock = {
      id: crypto.randomUUID(),
      type,
      order: (mission.blocks?.length || 0) + 1,
      config: getDefaultConfig(type),
    }

    setMission((prev) => ({
      ...prev,
      blocks: [...(prev.blocks || []), newBlock],
    }))

    // Automáticamente abrir el editor para el nuevo bloque
    setEditingBlockIndex(mission.blocks?.length || 0)
    setSelectedBlock(newBlock)
  }

  const getDefaultConfig = (type: MissionBlock["type"]) => {
    switch (type) {
      case "text":
        return {
          title: "Nuevo Bloque de Texto",
          content: "Escribe aquí el contenido educativo...",
          points: 10,
          image: "",
          fontSize: "medium",
        }
      case "quiz":
        return {
          title: "Nuevo Quiz",
          questions: [],
          passingScore: 70,
          showCorrectAnswers: true,
          points: 20,
        }
      case "memory":
        return {
          title: "Nuevo Juego de Memoria",
          description: "Encuentra las parejas correctas",
          cards: [],
          points: 20,
        }
      case "drag-drop":
        return {
          title: "Nuevo Arrastrar y Soltar",
          description: "Arrastra los elementos a su lugar correcto",
          items: [],
          targets: [],
          points: 25,
        }
      default:
        return { title: "Nuevo Bloque", points: 10 }
    }
  }

  const updateBlock = (blockIndex: number, updatedBlock: MissionBlock) => {
    setMission((prev) => ({
      ...prev,
      blocks: prev.blocks?.map((block, index) => (index === blockIndex ? updatedBlock : block)) || [],
    }))
    setSelectedBlock(updatedBlock)
  }

  const deleteBlock = (blockIndex: number) => {
    setMission((prev) => ({
      ...prev,
      blocks: prev.blocks?.filter((_, index) => index !== blockIndex) || [],
    }))
    setSelectedBlock(null)
    setEditingBlockIndex(null)
  }

  const calculateTotalPoints = () => {
    return mission.blocks?.reduce((total, block) => total + (block.config.points || 0), 0) || 0
  }

  const saveMission = async () => {
    if (!mission.title || !mission.blocks?.length) {
      alert("Por favor completa el título y agrega al menos un bloque antes de guardar.")
      return
    }

    setIsSaving(true)

    try {
      const finalMission: Mission = {
        id: mission.id || crypto.randomUUID(),
        title: mission.title,
        description: mission.description || "",
        subject: mission.subject || "general",
        educationalLevel: mission.educationalLevel || "primaria-inicial",
        estimatedTime: mission.estimatedTime || 15,
        difficulty: mission.difficulty || "beginner",
        blocks: mission.blocks || [],
        tags: mission.tags || [],
        points: calculateTotalPoints(),
        isPublished: true, // Por defecto publicamos la misión
        createdBy: "current-user", // En una app real, esto vendría del contexto de usuario
        createdAt: mission.createdAt || new Date(),
        updatedAt: new Date(),
      }

      const success = MissionStorage.saveMission(finalMission)

      if (success) {
        setMission(finalMission)
        alert("¡Misión guardada exitosamente!")
        onExit() // Volver al dashboard después de guardar
      } else {
        alert("Error al guardar la misión. Por favor intenta de nuevo.")
      }
    } catch (error) {
      console.error("Error saving mission:", error)
      alert("Error al guardar la misión. Por favor intenta de nuevo.")
    } finally {
      setIsSaving(false)
    }
  }

  if (showPreview && mission.blocks && mission.blocks.length > 0) {
    return (
      <MissionPreview
        mission={mission as Mission}
        onExit={() => setShowPreview(false)}
        onEdit={() => setShowPreview(false)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={onExit}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
            <h1 className="text-xl font-semibold">Editor de Misiones</h1>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowPreview(true)}
              disabled={!mission.blocks || mission.blocks.length === 0}
            >
              <Eye className="w-4 h-4 mr-2" />
              Vista Previa
            </Button>
            <Button onClick={saveMission} disabled={!mission.title || !mission.blocks?.length || isSaving}>
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? "Guardando..." : "Guardar Misión"}
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Panel de Configuración */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Información General</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Título de la Misión *</Label>
                  <Input
                    id="title"
                    value={mission.title}
                    onChange={(e) => setMission((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="Ej: Los Animales de la Granja"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Descripción</Label>
                  <Textarea
                    id="description"
                    value={mission.description}
                    onChange={(e) => setMission((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe qué aprenderán los estudiantes..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="subject">Materia</Label>
                  <Select
                    value={mission.subject}
                    onValueChange={(value) => setMission((prev) => ({ ...prev, subject: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una materia" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject.value} value={subject.value}>
                          {subject.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="level">Nivel Educativo</Label>
                  <Select
                    value={mission.educationalLevel}
                    onValueChange={(value) => setMission((prev) => ({ ...prev, educationalLevel: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona el nivel" />
                    </SelectTrigger>
                    <SelectContent>
                      {educationalLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="difficulty">Dificultad</Label>
                  <Select
                    value={mission.difficulty}
                    onValueChange={(value) => setMission((prev) => ({ ...prev, difficulty: value as any }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Principiante</SelectItem>
                      <SelectItem value="intermediate">Intermedio</SelectItem>
                      <SelectItem value="advanced">Avanzado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="time">Tiempo Estimado (minutos)</Label>
                  <Input
                    id="time"
                    type="number"
                    value={mission.estimatedTime}
                    onChange={(e) =>
                      setMission((prev) => ({ ...prev, estimatedTime: Number.parseInt(e.target.value) }))
                    }
                    min="5"
                    max="120"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Agregar Bloques</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" onClick={() => addBlock("text")}>
                  <Plus className="w-4 h-4 mr-2" />
                  Bloque de Texto
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addBlock("quiz")}>
                  <Plus className="w-4 h-4 mr-2" />
                  Quiz
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addBlock("memory")}>
                  <Plus className="w-4 h-4 mr-2" />
                  Juego de Memoria
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addBlock("drag-drop")}>
                  <Plus className="w-4 h-4 mr-2" />
                  Arrastrar y Soltar
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resumen</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Bloques:</span>
                    <span className="font-medium">{mission.blocks?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Puntos Totales:</span>
                    <span className="font-medium">{calculateTotalPoints()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tiempo Estimado:</span>
                    <span className="font-medium">{mission.estimatedTime} min</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Editor de Bloque */}
          <div className="lg:col-span-2">
            {editingBlockIndex !== null && selectedBlock ? (
              <BlockEditor
                block={selectedBlock}
                onUpdate={(updatedBlock) => updateBlock(editingBlockIndex, updatedBlock)}
                onClose={() => {
                  setEditingBlockIndex(null)
                  setSelectedBlock(null)
                }}
              />
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-gray-500">
                  <div className="text-4xl mb-4">⚙️</div>
                  <h3 className="font-medium mb-2">Editor de Bloques</h3>
                  <p className="text-sm">Selecciona un bloque de la lista o agrega uno nuevo para comenzar a editar.</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Lista de Bloques */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Estructura de la Misión</CardTitle>
              </CardHeader>
              <CardContent>
                {mission.blocks && mission.blocks.length > 0 ? (
                  <div className="space-y-3">
                    {mission.blocks.map((block, index) => (
                      <div
                        key={block.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-all ${
                          editingBlockIndex === index
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => {
                          setEditingBlockIndex(index)
                          setSelectedBlock(block)
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                              {index + 1}
                            </span>
                            <div className="truncate">
                              <h4 className="font-medium text-sm truncate">{block.config.title}</h4>
                              <p className="text-xs text-gray-500 capitalize">{block.type.replace("-", " ")}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                deleteBlock(index)
                              }}
                              className="text-red-600 hover:text-red-700 h-6 w-6 p-0"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-2xl mb-2">📚</div>
                    <p className="text-sm">No hay bloques aún. Agrega bloques usando el panel de la izquierda.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
