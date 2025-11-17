"use client"

import { useDraggable } from "@dnd-kit/core"
import { Card, CardContent } from "@/components/ui/card"
import { Type, HelpCircle, Puzzle, Map, Video, ImageIcon } from "lucide-react"

const blockTypes = [
  {
    id: "text",
    name: "Texto",
    icon: Type,
    description: "Contenido de texto enriquecido",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "quiz",
    name: "Quiz",
    icon: HelpCircle,
    description: "Preguntas interactivas",
    color: "bg-green-100 text-green-700",
  },
  {
    id: "puzzle",
    name: "Rompecabezas",
    icon: Puzzle,
    description: "Puzzle de imágenes",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: "map",
    name: "Mapa",
    icon: Map,
    description: "Mapa interactivo",
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: "video",
    name: "Video",
    icon: Video,
    description: "Contenido multimedia",
    color: "bg-red-100 text-red-700",
  },
  {
    id: "image",
    name: "Imagen",
    icon: ImageIcon,
    description: "Contenido de imagen",
    color: "bg-yellow-100 text-yellow-700",
  },
]

function DraggableBlock({ type }: { type: (typeof blockTypes)[0] }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `palette-${type.id}`,
  })

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`cursor-grab active:cursor-grabbing transition-all hover:shadow-md ${isDragging ? "opacity-50" : ""}`}
    >
      <CardContent className="p-4">
        <div className={`w-12 h-12 rounded-lg ${type.color} flex items-center justify-center mb-3`}>
          <type.icon className="w-6 h-6" />
        </div>
        <div className="font-medium text-sm">{type.name}</div>
        <div className="text-xs text-gray-500 mt-1">{type.description}</div>
      </CardContent>
    </Card>
  )
}

export function BlockPalette() {
  return (
    <div className="space-y-4">
      <div className="font-semibold text-lg">Componentes</div>
      <div className="text-sm text-gray-600 mb-4">Arrastra los componentes al canvas para crear tu misión</div>

      <div className="space-y-3">
        {blockTypes.map((type) => (
          <DraggableBlock key={type.id} type={type} />
        ))}
      </div>
    </div>
  )
}
