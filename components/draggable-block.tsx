"use client"

import { useDraggable } from "@dnd-kit/core"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Type, HelpCircle, Puzzle, Map, Video, Star } from "lucide-react"
import type { MissionBlock } from "../types/mission"

const blockIcons = {
  text: Type,
  quiz: HelpCircle,
  puzzle: Puzzle,
  map: Map,
  video: Video,
}

const blockColors = {
  text: "bg-blue-50 border-blue-200",
  quiz: "bg-green-50 border-green-200",
  puzzle: "bg-purple-50 border-purple-200",
  map: "bg-orange-50 border-orange-200",
  video: "bg-red-50 border-red-200",
}

interface DraggableBlockComponentProps {
  block: MissionBlock
  isSelected: boolean
  onSelect: () => void
}

export function DraggableBlockComponent({ block, isSelected, onSelect }: DraggableBlockComponentProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: block.id,
  })

  const style = {
    position: "absolute" as const,
    left: block.position.x,
    top: block.position.y,
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
  }

  const Icon = blockIcons[block.type]

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={onSelect}
      className={`
        w-48 cursor-grab active:cursor-grabbing transition-all hover:shadow-lg
        ${blockColors[block.type]}
        ${isSelected ? "ring-2 ring-blue-500 shadow-lg" : ""}
        ${isDragging ? "opacity-50 z-50" : ""}
      `}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4" />
            <span className="font-medium text-sm">{block.config.title}</span>
          </div>
          {block.config.required && <Star className="w-3 h-3 text-yellow-500 fill-current" />}
        </div>

        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            {block.type}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {block.config.points} pts
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
