"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Play, Pause, SkipForward } from "lucide-react"
import type { MissionBlock, AnimatedStoryConfig } from "../../types"

interface AnimatedStoryBlockProps {
  block: MissionBlock
  onComplete: (score: number, answers: any) => void
}

export function AnimatedStoryBlock({ block, onComplete }: AnimatedStoryBlockProps) {
  const config = block.config as AnimatedStoryConfig
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [sceneProgress, setSceneProgress] = useState(0)
  const [selectedChoices, setSelectedChoices] = useState<string[]>([])
  const [score, setScore] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [visibleCharacters, setVisibleCharacters] = useState<string[]>([])

  // Historia de ejemplo sobre el ciclo del agua
  const storyScenes = [
    {
      id: "scene1",
      background: "🌊",
      text: "Había una vez una pequeña gota de agua llamada Aqua que vivía en el océano...",
      characters: ["aqua"],
      animations: [
        { target: "aqua", type: "fadeIn" as const, duration: 1000, delay: 500 },
        { target: "aqua", type: "bounce" as const, duration: 2000, delay: 1500 },
      ],
      duration: 4000,
    },
    {
      id: "scene2",
      background: "☀️",
      text: "Un día, el sol brilló muy fuerte y Aqua comenzó a sentirse más ligera...",
      characters: ["aqua", "sun"],
      animations: [
        { target: "sun", type: "fadeIn" as const, duration: 1000, delay: 0 },
        { target: "aqua", type: "scale" as const, duration: 2000, delay: 1000 },
      ],
      duration: 4000,
    },
    {
      id: "scene3",
      background: "☁️",
      text: "¡Aqua se había convertido en vapor y subía hacia las nubes!",
      characters: ["aqua", "cloud"],
      animations: [
        { target: "cloud", type: "slideIn" as const, duration: 1500, delay: 0 },
        { target: "aqua", type: "fadeIn" as const, duration: 1000, delay: 1500 },
      ],
      duration: 4000,
    },
    {
      id: "scene4",
      background: "🌧️",
      text: "En las nubes, Aqua se enfrió y se convirtió en una gota de lluvia...",
      characters: ["aqua", "rain"],
      animations: [
        { target: "rain", type: "fadeIn" as const, duration: 1000, delay: 0 },
        { target: "aqua", type: "slideIn" as const, duration: 2000, delay: 1000 },
      ],
      duration: 4000,
    },
  ]

  const storyCharacters = [
    { id: "aqua", name: "Aqua", sprite: "💧", emotions: { happy: "💧", excited: "✨", sad: "😢" } },
    { id: "sun", name: "Sol", sprite: "☀️", emotions: { bright: "☀️", hot: "🔥" } },
    { id: "cloud", name: "Nube", sprite: "☁️", emotions: { fluffy: "☁️", dark: "⛈️" } },
    { id: "rain", name: "Lluvia", sprite: "🌧️", emotions: { gentle: "🌧️", heavy: "⛈️" } },
  ]

  const storyChoices = [
    {
      id: "choice1",
      text: "¿Qué proceso convierte el agua en vapor?",
      options: ["Evaporación", "Condensación", "Precipitación"],
      correct: 0,
      scene: "scene2",
    },
    {
      id: "choice2",
      text: "¿Dónde se forma el vapor de agua en nubes?",
      options: ["En el suelo", "En la atmósfera", "En los ríos"],
      correct: 1,
      scene: "scene3",
    },
  ]

  const currentScene = storyScenes[currentSceneIndex]

  useEffect(() => {
    if (isPlaying && currentScene) {
      // Mostrar personajes con animaciones
      setVisibleCharacters([])

      currentScene.animations.forEach((animation) => {
        setTimeout(() => {
          setVisibleCharacters((prev) => {
            if (!prev.includes(animation.target)) {
              return [...prev, animation.target]
            }
            return prev
          })
        }, animation.delay)
      })

      // Progreso de la escena
      const progressInterval = setInterval(() => {
        setSceneProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval)
            return 100
          }
          return prev + 100 / (currentScene.duration / 100)
        })
      }, 100)

      // Auto-avanzar a la siguiente escena
      const sceneTimeout = setTimeout(() => {
        if (currentSceneIndex < storyScenes.length - 1) {
          nextScene()
        } else {
          setIsCompleted(true)
        }
      }, currentScene.duration)

      return () => {
        clearInterval(progressInterval)
        clearTimeout(sceneTimeout)
      }
    }
  }, [isPlaying, currentSceneIndex])

  const nextScene = () => {
    if (currentSceneIndex < storyScenes.length - 1) {
      setCurrentSceneIndex((prev) => prev + 1)
      setSceneProgress(0)
      setVisibleCharacters([])
    }
  }

  const handleChoice = (choiceIndex: number, choice: any) => {
    const isCorrect = choiceIndex === choice.correct
    setSelectedChoices((prev) => [...prev, choice.id])
    setScore((prev) => prev + (isCorrect ? 20 : 5))

    if (isCorrect) {
      // Efecto visual de respuesta correcta
      setTimeout(() => {
        nextScene()
      }, 1000)
    }
  }

  const startStory = () => {
    setIsPlaying(true)
    setCurrentSceneIndex(0)
    setSceneProgress(0)
    setVisibleCharacters([])
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  useEffect(() => {
    if (isCompleted) {
      const finalScore = score + selectedChoices.length * 10
      setTimeout(() => {
        onComplete(finalScore, {
          scenesWatched: currentSceneIndex + 1,
          totalScenes: storyScenes.length,
          choicesCorrect: selectedChoices.length,
          storyCompleted: true,
        })
      }, 2000)
    }
  }, [isCompleted, score, selectedChoices, currentSceneIndex, onComplete])

  const getCharacterSprite = (characterId: string) => {
    const character = storyCharacters.find((c) => c.id === characterId)
    return character?.sprite || "❓"
  }

  const getAnimationClass = (characterId: string) => {
    if (!visibleCharacters.includes(characterId)) return "opacity-0"

    const animation = currentScene?.animations.find((a) => a.target === characterId)
    if (!animation) return "opacity-100"

    switch (animation.type) {
      case "fadeIn":
        return "opacity-100 animate-fadeIn"
      case "slideIn":
        return "opacity-100 animate-slideInFromLeft"
      case "bounce":
        return "opacity-100 animate-bounce"
      case "scale":
        return "opacity-100 animate-pulse"
      default:
        return "opacity-100"
    }
  }

  const overallProgress = ((currentSceneIndex + 1) / storyScenes.length) * 100

  // Verificar si hay una pregunta para la escena actual
  const currentChoice = storyChoices.find((choice) => choice.scene === currentScene?.id)

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {config.title}
          {isCompleted && <CheckCircle className="w-5 h-5 text-green-500" />}
        </CardTitle>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-sm">Puntuación: {score}</span>
            <span className="text-sm">
              Escena: {currentSceneIndex + 1}/{storyScenes.length}
            </span>
          </div>
          <Progress value={overallProgress} className="w-32" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {!isPlaying && !isCompleted && (
          <div className="text-center space-y-4">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">El Viaje de Aqua: El Ciclo del Agua</h3>
              <p className="text-gray-600 mb-4">
                Acompaña a Aqua en su increíble viaje a través del ciclo del agua y aprende sobre evaporación,
                condensación y precipitación.
              </p>
              <div className="text-4xl mb-4">💧☀️☁️🌧️</div>
            </div>
            <Button onClick={startStory} size="lg" className="animate-pulse">
              <Play className="w-4 h-4 mr-2" />
              Comenzar Historia
            </Button>
          </div>
        )}

        {isPlaying && currentScene && (
          <div className="space-y-6">
            {/* Escenario */}
            <div className="relative bg-gradient-to-b from-sky-200 to-blue-100 rounded-lg p-8 min-h-[300px] overflow-hidden">
              {/* Fondo */}
              <div className="absolute top-4 right-4 text-6xl opacity-50">{currentScene.background}</div>

              {/* Personajes */}
              <div className="flex justify-center items-center h-full space-x-8">
                {currentScene.characters.map((characterId) => (
                  <div
                    key={characterId}
                    className={`text-6xl transition-all duration-1000 ${getAnimationClass(characterId)}`}
                  >
                    {getCharacterSprite(characterId)}
                  </div>
                ))}
              </div>

              {/* Efectos de partículas */}
              {visibleCharacters.includes("sun") && (
                <div className="absolute top-8 left-8 text-yellow-400 animate-ping">✨</div>
              )}
              {visibleCharacters.includes("rain") && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-blue-400 animate-bounce">
                  💧💧💧
                </div>
              )}
            </div>

            {/* Texto narrativo */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
              <p className="text-lg text-gray-700 leading-relaxed">{currentScene.text}</p>
              <Progress value={sceneProgress} className="mt-4 h-2" />
            </div>

            {/* Pregunta interactiva */}
            {currentChoice && !selectedChoices.includes(currentChoice.id) && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h4 className="font-semibold text-yellow-800 mb-4">{currentChoice.text}</h4>
                <div className="space-y-2">
                  {currentChoice.options.map((option, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => handleChoice(index, currentChoice)}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Controles */}
            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={togglePlayPause}>
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              <Button variant="outline" onClick={nextScene} disabled={currentSceneIndex >= storyScenes.length - 1}>
                <SkipForward className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {isCompleted && (
          <div className="text-center space-y-4 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg">
            <div className="text-4xl mb-4">🎭</div>
            <h3 className="text-xl font-bold text-blue-600">¡Historia Completada!</h3>
            <p className="text-gray-600">Has aprendido sobre el ciclo del agua siguiendo el viaje de Aqua</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Escenas vistas:</span>
                <div className="font-bold">
                  {storyScenes.length}/{storyScenes.length}
                </div>
              </div>
              <div>
                <span className="text-gray-600">Puntuación final:</span>
                <div className="font-bold">{score + selectedChoices.length * 10}</div>
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-4">
              <span className="text-2xl">💧</span>
              <span className="text-2xl">→</span>
              <span className="text-2xl">☀️</span>
              <span className="text-2xl">→</span>
              <span className="text-2xl">☁️</span>
              <span className="text-2xl">→</span>
              <span className="text-2xl">🌧️</span>
            </div>
          </div>
        )}
      </CardContent>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideInFromLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        
        .animate-slideInFromLeft {
          animation: slideInFromLeft 1s ease-out;
        }
      `}</style>
    </Card>
  )
}
