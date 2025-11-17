"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Beaker, Thermometer, Flame, AlertTriangle } from "lucide-react"
import type { MissionBlock, LabSimulatorConfig } from "../../types"

interface LabSimulatorBlockProps {
  block: MissionBlock
  onComplete: (score: number, answers: any) => void
}

export function LabSimulatorBlock({ block, onComplete }: LabSimulatorBlockProps) {
  const config = block.config as LabSimulatorConfig
  const [currentStep, setCurrentStep] = useState(0)
  const [mixedChemicals, setMixedChemicals] = useState<string[]>([])
  const [temperature, setTemperature] = useState(20)
  const [isHeating, setIsHeating] = useState(false)
  const [experimentResult, setExperimentResult] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [safetyViolations, setSafetyViolations] = useState(0)

  // Experimento de ejemplo: Mezcla de colores/reacciones químicas
  const experiment = {
    id: "color-mixing",
    name: "Mezcla de Colores Químicos",
    steps: [
      {
        id: "step1",
        instruction: "Agrega 50ml de solución azul al vaso de precipitados",
        action: "mix" as const,
        parameters: { chemical: "blue-solution", amount: 50 },
      },
      {
        id: "step2",
        instruction: "Agrega 30ml de solución amarilla",
        action: "mix" as const,
        parameters: { chemical: "yellow-solution", amount: 30 },
      },
      {
        id: "step3",
        instruction: "Calienta la mezcla a 60°C",
        action: "heat" as const,
        parameters: { targetTemp: 60 },
      },
      {
        id: "step4",
        instruction: "Observa el cambio de color y registra el resultado",
        action: "observe" as const,
        parameters: {},
      },
    ],
    expectedResult: "green-solution",
    safetyNotes: ["Usar gafas de protección", "No exceder 80°C", "Mantener ventilación adecuada"],
  }

  const chemicals = [
    {
      id: "blue-solution",
      name: "Solución Azul",
      formula: "CuSO₄",
      color: "#4A90E2",
      state: "liquid" as const,
      dangerous: false,
    },
    {
      id: "yellow-solution",
      name: "Solución Amarilla",
      formula: "K₂CrO₄",
      color: "#F5D76E",
      state: "liquid" as const,
      dangerous: true,
    },
  ]

  const currentStepData = experiment.steps[currentStep]

  const handleChemicalMix = (chemicalId: string) => {
    const chemical = chemicals.find((c) => c.id === chemicalId)
    if (!chemical) return

    if (chemical.dangerous && safetyViolations === 0) {
      setSafetyViolations(1)
    }

    setMixedChemicals((prev) => [...prev, chemicalId])
    setScore((prev) => prev + 15)

    // Simular cambio de color
    if (mixedChemicals.includes("blue-solution") && chemicalId === "yellow-solution") {
      setTimeout(() => {
        setExperimentResult("green-solution")
      }, 1000)
    }
  }

  const handleHeating = () => {
    if (isHeating) return

    setIsHeating(true)
    const targetTemp = currentStepData.parameters?.targetTemp || 60

    const heatInterval = setInterval(() => {
      setTemperature((prev) => {
        if (prev >= targetTemp) {
          clearInterval(heatInterval)
          setIsHeating(false)
          setScore((prevScore) => prevScore + 20)
          return targetTemp
        }
        return prev + 2
      })
    }, 100)
  }

  const handleNextStep = () => {
    if (currentStep < experiment.steps.length - 1) {
      setCurrentStep((prev) => prev + 1)
      setScore((prev) => prev + 10)
    } else {
      // Experimento completado
      setIsCompleted(true)
      const finalScore = score + (safetyViolations === 0 ? 50 : 25) // Bonus por seguridad
      setTimeout(() => {
        onComplete(finalScore, {
          experimentCompleted: experiment.id,
          safetyViolations,
          finalResult: experimentResult,
          stepsCompleted: experiment.steps.length,
        })
      }, 2000)
    }
  }

  const canProceed = () => {
    switch (currentStepData.action) {
      case "mix":
        const requiredChemical = currentStepData.parameters?.chemical
        return mixedChemicals.includes(requiredChemical)
      case "heat":
        const targetTemp = currentStepData.parameters?.targetTemp || 60
        return temperature >= targetTemp
      case "observe":
        return experimentResult !== null
      default:
        return true
    }
  }

  const getMixtureColor = () => {
    if (mixedChemicals.length === 0) return "#FFFFFF"
    if (mixedChemicals.includes("blue-solution") && mixedChemicals.includes("yellow-solution")) {
      return experimentResult === "green-solution" ? "#4CAF50" : "#7CB342"
    }
    if (mixedChemicals.includes("blue-solution")) return "#4A90E2"
    if (mixedChemicals.includes("yellow-solution")) return "#F5D76E"
    return "#FFFFFF"
  }

  const progress = ((currentStep + 1) / experiment.steps.length) * 100

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Beaker className="w-5 h-5" />
          {config.title}
          {isCompleted && <CheckCircle className="w-5 h-5 text-green-500" />}
        </CardTitle>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-sm">Puntuación: {score}</span>
            <span className="text-sm">
              Paso: {currentStep + 1}/{experiment.steps.length}
            </span>
          </div>
          <Progress value={progress} className="w-32" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Área de seguridad */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <span className="font-semibold text-yellow-800">Normas de Seguridad</span>
          </div>
          <ul className="text-sm text-yellow-700 space-y-1">
            {experiment.safetyNotes.map((note, index) => (
              <li key={index}>• {note}</li>
            ))}
          </ul>
          {safetyViolations > 0 && (
            <div className="mt-2 text-red-600 text-sm font-medium">⚠️ Violaciones de seguridad: {safetyViolations}</div>
          )}
        </div>

        {/* Instrucción actual */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 mb-2">Paso {currentStep + 1}:</h4>
          <p className="text-blue-700">{currentStepData.instruction}</p>
        </div>

        {/* Simulador visual */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Área de trabajo */}
          <div className="space-y-4">
            <h4 className="font-semibold">Mesa de Trabajo</h4>

            {/* Vaso de precipitados */}
            <div className="relative">
              <div className="w-32 h-40 mx-auto border-4 border-gray-400 rounded-b-lg bg-gradient-to-t from-gray-100 to-transparent">
                <div
                  className="absolute bottom-0 left-0 right-0 rounded-b-lg transition-all duration-1000"
                  style={{
                    backgroundColor: getMixtureColor(),
                    height: mixedChemicals.length > 0 ? "60%" : "0%",
                    animation: isHeating ? "bubble 0.5s infinite" : "none",
                  }}
                />
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-600">Vaso</div>
              </div>

              {/* Termómetro */}
              <div className="absolute -right-8 top-0 flex flex-col items-center">
                <Thermometer className="w-6 h-6 text-red-500" />
                <span className="text-sm font-mono bg-white px-1 rounded">{temperature}°C</span>
              </div>
            </div>

            {/* Mechero Bunsen */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-8 h-12 bg-gray-600 rounded-t-lg"></div>
                {isHeating && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <Flame className="w-6 h-6 text-orange-500 animate-pulse" />
                  </div>
                )}
                <Button
                  size="sm"
                  variant={isHeating ? "destructive" : "outline"}
                  onClick={handleHeating}
                  disabled={
                    currentStepData.action !== "heat" || temperature >= (currentStepData.parameters?.targetTemp || 60)
                  }
                  className="mt-2"
                >
                  {isHeating ? "Calentando..." : "Encender"}
                </Button>
              </div>
            </div>
          </div>

          {/* Químicos disponibles */}
          <div className="space-y-4">
            <h4 className="font-semibold">Químicos Disponibles</h4>
            <div className="space-y-3">
              {chemicals.map((chemical) => (
                <div key={chemical.id} className="border rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{chemical.name}</span>
                    {chemical.dangerous && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
                  </div>
                  <div className="text-sm text-gray-600 mb-2">Fórmula: {chemical.formula}</div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded border" style={{ backgroundColor: chemical.color }} />
                    <Button
                      size="sm"
                      onClick={() => handleChemicalMix(chemical.id)}
                      disabled={
                        currentStepData.action !== "mix" ||
                        currentStepData.parameters?.chemical !== chemical.id ||
                        mixedChemicals.includes(chemical.id)
                      }
                    >
                      {mixedChemicals.includes(chemical.id) ? "Agregado" : "Agregar"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Resultado del experimento */}
        {experimentResult && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-semibold text-green-800 mb-2">Resultado Observado:</h4>
            <p className="text-green-700">
              La mezcla ha cambiado a color verde, indicando la formación de un nuevo compuesto.
            </p>
          </div>
        )}

        {/* Controles */}
        <div className="flex justify-center">
          <Button
            onClick={handleNextStep}
            disabled={!canProceed()}
            size="lg"
            className={canProceed() ? "animate-pulse" : ""}
          >
            {currentStep === experiment.steps.length - 1 ? "Finalizar Experimento" : "Siguiente Paso"}
          </Button>
        </div>

        {isCompleted && (
          <div className="text-center space-y-2 p-4 bg-green-50 rounded-lg">
            <CheckCircle className="w-8 h-8 text-green-500 mx-auto" />
            <p className="text-lg font-semibold text-green-600">¡Experimento Completado!</p>
            <p className="text-gray-600">Puntuación final: {score + (safetyViolations === 0 ? 50 : 25)}</p>
            {safetyViolations === 0 && (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                🏆 Bonus por Seguridad Perfecta
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      <style jsx>{`
        @keyframes bubble {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
      `}</style>
    </Card>
  )
}
