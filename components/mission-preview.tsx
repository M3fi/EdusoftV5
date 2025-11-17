"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Edit, Play } from "lucide-react"
import { MissionPlayer } from "./mission-player"
import type { Mission } from "../types/mission"

interface MissionPreviewProps {
  mission: Mission
  onExit: () => void
  onEdit: () => void
}

export function MissionPreview({ mission, onExit, onEdit }: MissionPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  if (isPlaying) {
    return (
      <MissionPlayer
        mission={mission}
        onExit={() => setIsPlaying(false)}
        onComplete={(score, answers) => {
          console.log("Preview completed:", { score, answers })
          setIsPlaying(false)
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={onExit}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al Editor
            </Button>
            <h1 className="text-xl font-semibold">Vista Previa: {mission.title}</h1>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={onEdit}>
              <Edit className="w-4 h-4 mr-2" />
              Editar
            </Button>
            <Button onClick={() => setIsPlaying(true)}>
              <Play className="w-4 h-4 mr-2" />
              Probar Misión
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>{mission.title}</CardTitle>
              <p className="text-gray-600">{mission.description}</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Información de la Misión</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Materia:</span>
                      <span className="font-medium capitalize">{mission.subject}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Nivel:</span>
                      <span className="font-medium">{mission.educationalLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dificultad:</span>
                      <span className="font-medium capitalize">{mission.difficulty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tiempo Estimado:</span>
                      <span className="font-medium">{mission.estimatedTime} minutos</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Puntos Totales:</span>
                      <span className="font-medium">{mission.points}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Estructura ({mission.blocks.length} bloques)</h3>
                  <div className="space-y-2">
                    {mission.blocks.map((block, index) => (
                      <div key={block.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                        <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
                          {index + 1}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{block.config.title}</p>
                          <p className="text-xs text-gray-500 capitalize">{block.type.replace("-", " ")}</p>
                        </div>
                        <span className="text-xs text-gray-500">{block.config.points} pts</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button size="lg" onClick={() => setIsPlaying(true)}>
                  <Play className="w-5 h-5 mr-2" />
                  Probar Misión Completa
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
