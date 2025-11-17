"use client"

import { useDroppable } from "@dnd-kit/core"
import type { MissionBlock } from "../types/mission"
import { DraggableBlockComponent } from "./draggable-block"

interface MissionCanvasProps {
  blocks: MissionBlock[]
  onBlockSelect: (block: MissionBlock) => void
  selectedBlock: MissionBlock | null
}

export function MissionCanvas({ blocks, onBlockSelect, selectedBlock }: MissionCanvasProps) {
  const { setNodeRef } = useDroppable({
    id: "canvas",
  })

  return (
    <div
      ref={setNodeRef}
      className="w-full h-full bg-gray-50 relative overflow-auto"
      style={{
        backgroundImage: `
          radial-gradient(circle, #e5e7eb 1px, transparent 1px)
        `,
        backgroundSize: "20px 20px",
      }}
    >
      {blocks.map((block) => (
        <DraggableBlockComponent
          key={block.id}
          block={block}
          isSelected={selectedBlock?.id === block.id}
          onSelect={() => onBlockSelect(block)}
        />
      ))}

      {blocks.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="text-xl mb-2">🎯</div>
            <div className="font-medium">Arrastra componentes aquí</div>
            <div className="text-sm">para comenzar a crear tu misión</div>
          </div>
        </div>
      )}
    </div>
  )
}
