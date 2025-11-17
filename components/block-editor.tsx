"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2, X, Upload } from "lucide-react"
import type { MissionBlock, Question } from "../types/mission"

interface BlockEditorProps {
  block: MissionBlock
  onUpdate: (block: MissionBlock) => void
  onClose: () => void
}

export function BlockEditor({ block, onUpdate, onClose }: BlockEditorProps) {
  const [localBlock, setLocalBlock] = useState(block)

  const updateConfig = (updates: any) => {
    const updatedBlock = {
      ...localBlock,
      config: { ...localBlock.config, ...updates },
    }
    setLocalBlock(updatedBlock)
    onUpdate(updatedBlock)
  }

  const renderEditor = () => {
    switch (block.type) {
      case "text":
        return <TextEditor config={localBlock.config} onUpdate={updateConfig} />
      case "quiz":
        return <QuizEditor config={localBlock.config} onUpdate={updateConfig} />
      case "memory":
        return <MemoryEditor config={localBlock.config} onUpdate={updateConfig} />
      case "drag-drop":
        return <DragDropEditor config={localBlock.config} onUpdate={updateConfig} />
      default:
        return <div className="text-sm text-gray-500">Editor no disponible para este tipo de bloque</div>
    }
  }

  return (
    <Card className="h-fit max-h-[80vh] overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Editar Bloque</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 overflow-y-auto max-h-[60vh]">
        <div>
          <Label htmlFor="block-title">Título del Bloque</Label>
          <Input
            id="block-title"
            value={localBlock.config.title}
            onChange={(e) => updateConfig({ title: e.target.value })}
          />
        </div>

        <div>
          <Label htmlFor="block-points">Puntos</Label>
          <Input
            id="block-points"
            type="number"
            value={localBlock.config.points}
            onChange={(e) => updateConfig({ points: Number.parseInt(e.target.value) || 0 })}
            min="0"
            max="100"
          />
        </div>

        <div className="border-t pt-4">
          <h4 className="font-medium mb-3">Configuración Específica</h4>
          {renderEditor()}
        </div>
      </CardContent>
    </Card>
  )
}

// Componente para subir imágenes
function ImageUploader({ value, onChange, label }: { value: string; onChange: (url: string) => void; label: string }) {
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // En una aplicación real, aquí subirías la imagen a un servicio como Cloudinary, AWS S3, etc.
      // Por ahora, usaremos URL.createObjectURL para demostración
      const imageUrl = URL.createObjectURL(file)
      onChange(imageUrl)
    }
  }

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex items-center gap-2">
        <Input
          type="url"
          placeholder="URL de la imagen o sube una imagen"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <div className="relative">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Button type="button" variant="outline" size="sm">
            <Upload className="w-4 h-4" />
          </Button>
        </div>
      </div>
      {value && (
        <div className="mt-2">
          <img
            src={value || "/placeholder.svg"}
            alt="Preview"
            className="w-full max-w-xs h-32 object-cover rounded border"
          />
        </div>
      )}
    </div>
  )
}

function TextEditor({ config, onUpdate }: { config: any; onUpdate: (updates: any) => void }) {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="content">Contenido</Label>
        <Textarea
          id="content"
          value={config.content || ""}
          onChange={(e) => onUpdate({ content: e.target.value })}
          placeholder="Escribe el contenido educativo aquí..."
          rows={6}
        />
      </div>

      <ImageUploader value={config.image || ""} onChange={(image) => onUpdate({ image })} label="Imagen (opcional)" />

      <div>
        <Label htmlFor="fontSize">Tamaño de Fuente</Label>
        <Select value={config.fontSize || "medium"} onValueChange={(value) => onUpdate({ fontSize: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="small">Pequeño</SelectItem>
            <SelectItem value="medium">Mediano</SelectItem>
            <SelectItem value="large">Grande</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

function QuizEditor({ config, onUpdate }: { config: any; onUpdate: (updates: any) => void }) {
  const addQuestion = () => {
    const newQuestion: Question = {
      id: crypto.randomUUID(),
      text: "",
      type: "multiple_choice",
      options: ["", "", "", ""],
      correctAnswer: 0,
      points: 10,
      image: "", // Añadir campo de imagen
    }

    onUpdate({
      questions: [...(config.questions || []), newQuestion],
    })
  }

  const updateQuestion = (index: number, updates: Partial<Question>) => {
    const questions = [...(config.questions || [])]
    questions[index] = { ...questions[index], ...updates }
    onUpdate({ questions })
  }

  const deleteQuestion = (index: number) => {
    const questions = [...(config.questions || [])]
    questions.splice(index, 1)
    onUpdate({ questions })
  }

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="passing-score">Puntuación Mínima (%)</Label>
        <Input
          id="passing-score"
          type="number"
          value={config.passingScore || 70}
          onChange={(e) => onUpdate({ passingScore: Number.parseInt(e.target.value) || 70 })}
          min="0"
          max="100"
        />
      </div>

      <div className="flex items-center justify-between">
        <Label>Mostrar Respuestas Correctas</Label>
        <Switch
          checked={config.showCorrectAnswers !== false}
          onCheckedChange={(checked) => onUpdate({ showCorrectAnswers: checked })}
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Preguntas</Label>
          <Button size="sm" onClick={addQuestion}>
            <Plus className="w-4 h-4 mr-1" />
            Agregar
          </Button>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {(config.questions || []).map((question: Question, index: number) => (
            <Card key={question.id} className="p-3">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Pregunta {index + 1}</Label>
                  <Button variant="ghost" size="sm" onClick={() => deleteQuestion(index)} className="text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <Input
                  placeholder="Escribe la pregunta..."
                  value={question.text}
                  onChange={(e) => updateQuestion(index, { text: e.target.value })}
                />

                {/* Agregar imagen a la pregunta */}
                <ImageUploader
                  value={question.image || ""}
                  onChange={(image) => updateQuestion(index, { image })}
                  label="Imagen de la pregunta (opcional)"
                />

                <Select value={question.type} onValueChange={(value) => updateQuestion(index, { type: value as any })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="multiple_choice">Opción Múltiple</SelectItem>
                    <SelectItem value="true_false">Verdadero/Falso</SelectItem>
                    <SelectItem value="short_answer">Respuesta Corta</SelectItem>
                  </SelectContent>
                </Select>

                {question.type === "multiple_choice" && (
                  <div className="space-y-2">
                    {question.options?.map((option, optIndex) => (
                      <div key={optIndex} className="flex items-center gap-2">
                        <Input
                          placeholder={`Opción ${optIndex + 1}`}
                          value={option}
                          onChange={(e) => {
                            const newOptions = [...(question.options || [])]
                            newOptions[optIndex] = e.target.value
                            updateQuestion(index, { options: newOptions })
                          }}
                        />
                        <Switch
                          checked={question.correctAnswer === optIndex}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              updateQuestion(index, { correctAnswer: optIndex })
                            }
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {question.type === "true_false" && (
                  <Select
                    value={question.correctAnswer?.toString()}
                    onValueChange={(value) => updateQuestion(index, { correctAnswer: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Respuesta correcta" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Verdadero</SelectItem>
                      <SelectItem value="false">Falso</SelectItem>
                    </SelectContent>
                  </Select>
                )}

                {question.type === "short_answer" && (
                  <Input
                    placeholder="Respuesta correcta"
                    value={question.correctAnswer || ""}
                    onChange={(e) => updateQuestion(index, { correctAnswer: e.target.value })}
                  />
                )}

                <div>
                  <Label className="text-xs">Puntos</Label>
                  <Input
                    type="number"
                    value={question.points || 10}
                    onChange={(e) => updateQuestion(index, { points: Number.parseInt(e.target.value) || 10 })}
                    min="1"
                    max="50"
                    className="w-20"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

function MemoryEditor({ config, onUpdate }: { config: any; onUpdate: (updates: any) => void }) {
  const addCardPair = () => {
    const pairId = crypto.randomUUID()
    const newCards = [
      { id: crypto.randomUUID(), content: "", matchId: pairId, image: "" },
      { id: crypto.randomUUID(), content: "", matchId: pairId, image: "" },
    ]

    onUpdate({
      cards: [...(config.cards || []), ...newCards],
    })
  }

  const updateCard = (cardId: string, updates: any) => {
    const cards = [...(config.cards || [])]
    const cardIndex = cards.findIndex((card) => card.id === cardId)
    if (cardIndex !== -1) {
      cards[cardIndex] = { ...cards[cardIndex], ...updates }
      onUpdate({ cards })
    }
  }

  const deleteCardPair = (matchId: string) => {
    const cards = (config.cards || []).filter((card: any) => card.matchId !== matchId)
    onUpdate({ cards })
  }

  // Agrupar cartas por parejas
  const cardPairs = (config.cards || []).reduce((pairs: any, card: any) => {
    if (!pairs[card.matchId]) {
      pairs[card.matchId] = []
    }
    pairs[card.matchId].push(card)
    return pairs
  }, {})

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="description">Descripción</Label>
        <Input
          id="description"
          value={config.description || ""}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="Ej: Encuentra las parejas correctas"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Parejas de Cartas</Label>
          <Button size="sm" onClick={addCardPair}>
            <Plus className="w-4 h-4 mr-1" />
            Agregar Pareja
          </Button>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {Object.entries(cardPairs).map(([matchId, cards]: [string, any]) => (
            <Card key={matchId} className="p-3">
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-medium">Pareja</Label>
                <Button variant="ghost" size="sm" onClick={() => deleteCardPair(matchId)} className="text-red-600">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-3">
                {cards.map((card: any, index: number) => (
                  <div key={card.id} className="space-y-2">
                    <Label className="text-xs">Carta {index + 1}</Label>
                    <Input
                      placeholder="Contenido de la carta"
                      value={card.content}
                      onChange={(e) => updateCard(card.id, { content: e.target.value })}
                    />
                    <ImageUploader
                      value={card.image || ""}
                      onChange={(image) => updateCard(card.id, { image })}
                      label="Imagen (opcional)"
                    />
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

function DragDropEditor({ config, onUpdate }: { config: any; onUpdate: (updates: any) => void }) {
  const addItem = () => {
    const newItem = {
      id: crypto.randomUUID(),
      content: "",
      correctTargetId: "",
      image: "",
    }

    onUpdate({
      items: [...(config.items || []), newItem],
    })
  }

  const addTarget = () => {
    const newTarget = {
      id: crypto.randomUUID(),
      label: "",
      image: "",
    }

    onUpdate({
      targets: [...(config.targets || []), newTarget],
    })
  }

  const updateItem = (index: number, updates: any) => {
    const items = [...(config.items || [])]
    items[index] = { ...items[index], ...updates }
    onUpdate({ items })
  }

  const updateTarget = (index: number, updates: any) => {
    const targets = [...(config.targets || [])]
    targets[index] = { ...targets[index], ...updates }
    onUpdate({ targets })
  }

  const deleteItem = (index: number) => {
    const items = [...(config.items || [])]
    items.splice(index, 1)
    onUpdate({ items })
  }

  const deleteTarget = (index: number) => {
    const targets = [...(config.targets || [])]
    targets.splice(index, 1)
    onUpdate({ targets })
  }

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="description">Descripción</Label>
        <Input
          id="description"
          value={config.description || ""}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="Ej: Arrastra cada elemento a su lugar correcto"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Elementos para Arrastrar</Label>
          <Button size="sm" onClick={addItem}>
            <Plus className="w-4 h-4 mr-1" />
            Agregar
          </Button>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto">
          {(config.items || []).map((item: any, index: number) => (
            <Card key={item.id} className="p-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Contenido del elemento"
                    value={item.content}
                    onChange={(e) => updateItem(index, { content: e.target.value })}
                  />
                  <Select
                    value={item.correctTargetId}
                    onValueChange={(value) => updateItem(index, { correctTargetId: value })}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Destino correcto" />
                    </SelectTrigger>
                    <SelectContent>
                      {(config.targets || []).map((target: any) => (
                        <SelectItem key={target.id} value={target.id}>
                          {target.label || "Sin etiqueta"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="ghost" size="sm" onClick={() => deleteItem(index)} className="text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <ImageUploader
                  value={item.image || ""}
                  onChange={(image) => updateItem(index, { image })}
                  label="Imagen del elemento (opcional)"
                />
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Zonas de Destino</Label>
          <Button size="sm" onClick={addTarget}>
            <Plus className="w-4 h-4 mr-1" />
            Agregar
          </Button>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto">
          {(config.targets || []).map((target: any, index: number) => (
            <Card key={target.id} className="p-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Etiqueta del destino"
                    value={target.label}
                    onChange={(e) => updateTarget(index, { label: e.target.value })}
                  />
                  <Button variant="ghost" size="sm" onClick={() => deleteTarget(index)} className="text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <ImageUploader
                  value={target.image || ""}
                  onChange={(image) => updateTarget(index, { image })}
                  label="Imagen de fondo del destino (opcional)"
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
