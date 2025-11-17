"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import type { MissionBlock } from "../../types"

interface TextBlockProps {
  block: MissionBlock
  onComplete: (score: number, answers: any) => void
}

export function TextBlock({ block, onComplete }: TextBlockProps) {
  const [isCompleted, setIsCompleted] = useState(false)

  const handleComplete = () => {
    setIsCompleted(true)
    onComplete(block.config.points, { read: true })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {block.config.title}
          {isCompleted && <CheckCircle className="w-5 h-5 text-green-500" />}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed">{block.config.description}</p>
        </div>

        <div className="flex justify-center">
          <Button onClick={handleComplete} disabled={isCompleted} className={isCompleted ? "bg-green-500" : ""}>
            {isCompleted ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Completado
              </>
            ) : (
              "Continuar"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
