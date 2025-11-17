"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Shuffle, RotateCcw, Lightbulb } from "lucide-react"
import type { MissionBlock, WordBuilderConfig } from "../../types"

interface WordBuilderBlockProps {
  block: MissionBlock
  onComplete: (score: number, answers: any) => void
}

export function WordBuilderBlock({ block, onComplete }: WordBuilderBlockProps) {
  const config = block.config as WordBuilderConfig
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [selectedLetters, setSelectedLetters] = useState<string[]>([])
  const [availableLetters, setAvailableLetters] = useState<string[]>([])
  const [completedWords, setCompletedWords] = useState<string[]>([])
  const [score, setScore] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [animatingLetters, setAnimatingLetters] = useState<number[]>([])

  // Palabras de ejemplo para el tema de animales
  const targetWords = [
    { word: "GATO", definition: "Animal doméstico que maúlla", image: "🐱", difficulty: 1 },
    { word: "PERRO", definition: "Mejor amigo del hombre", image: "🐶", difficulty: 1 },
    { word: "ELEFANTE", definition: "Animal grande con trompa", image: "🐘", difficulty: 2 },
    { word: "MARIPOSA", definition: "Insecto con alas coloridas", image: "🦋", difficulty: 2 },
  ]

  const currentWord = targetWords[currentWordIndex]

  // Generar letras disponibles
  useEffect(() => {
    const wordLetters = currentWord.word.split("")
    const extraLetters = ["A", "E", "I", "O", "U", "R", "S", "T", "N", "L"]
    const shuffledLetters = [...wordLetters, ...extraLetters.slice(0, 6)].sort(() => Math.random() - 0.5)
    setAvailableLetters(shuffledLetters)
    setSelectedLetters([])
    setShowHint(false)
  }, [currentWordIndex])

  const handleLetterClick = (letter: string, index: number) => {
    if (selectedLetters.length < currentWord.word.length) {
      setSelectedLetters((prev) => [...prev, letter])
      setAvailableLetters((prev) => prev.filter((_, i) => i !== index))

      // Animación de la letra
      setAnimatingLetters((prev) => [...prev, index])
      setTimeout(() => {
        setAnimatingLetters((prev) => prev.filter((i) => i !== index))
      }, 300)
    }
  }

  const handleRemoveLetter = (index: number) => {
    const letter = selectedLetters[index]
    setSelectedLetters((prev) => prev.filter((_, i) => i !== index))
    setAvailableLetters((prev) => [...prev, letter])
  }

  const checkWord = () => {
    const formedWord = selectedLetters.join("")
    if (formedWord === currentWord.word) {
      // Palabra correcta
      setCompletedWords((prev) => [...prev, formedWord])
      setScore((prev) => prev + currentWord.difficulty * 25 + (showHint ? 0 : 10))

      if (currentWordIndex < targetWords.length - 1) {
        setTimeout(() => {
          setCurrentWordIndex((prev) => prev + 1)
        }, 1500)
      } else {
        // Juego completado
        setIsCompleted(true)
        setTimeout(() => {
          onComplete(score + currentWord.difficulty * 25 + (showHint ? 0 : 10), {
            wordsCompleted: completedWords.length + 1,
            totalWords: targetWords.length,
            hintsUsed: showHint ? 1 : 0,
            finalScore: score + currentWord.difficulty * 25 + (showHint ? 0 : 10),
          })
        }, 2000)
      }
    } else {
      // Palabra incorrecta - efecto de vibración
      const wordContainer = document.getElementById("word-container")
      if (wordContainer) {
        wordContainer.classList.add("animate-shake")
        setTimeout(() => {
          wordContainer.classList.remove("animate-shake")
        }, 500)
      }
    }
  }

  const shuffleLetters = () => {
    setAvailableLetters((prev) => [...prev].sort(() => Math.random() - 0.5))
  }

  const resetWord = () => {
    const wordLetters = currentWord.word.split("")
    const extraLetters = ["A", "E", "I", "O", "U", "R", "S", "T", "N", "L"]
    const shuffledLetters = [...wordLetters, ...extraLetters.slice(0, 6)].sort(() => Math.random() - 0.5)
    setAvailableLetters(shuffledLetters)
    setSelectedLetters([])
    setShowHint(false)
  }

  const progress = (completedWords.length / targetWords.length) * 100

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
              Palabra: {currentWordIndex + 1}/{targetWords.length}
            </span>
          </div>
          <Progress value={progress} className="w-32" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {!isCompleted && (
          <>
            {/* Imagen y pista de la palabra */}
            <div className="text-center space-y-4">
              <div className="text-6xl animate-bounce">{currentWord.image}</div>
              <div className="space-y-2">
                <p className="text-lg font-medium text-gray-700">{currentWord.definition}</p>
                {showHint && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="text-yellow-800">
                      💡 Pista: La palabra tiene {currentWord.word.length} letras y empieza con "{currentWord.word[0]}"
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Área de construcción de palabra */}
            <div className="space-y-4">
              <h4 className="text-center font-semibold">Forma la palabra:</h4>
              <div id="word-container" className="flex justify-center gap-2 min-h-[60px] items-center">
                {Array.from({ length: currentWord.word.length }).map((_, index) => (
                  <div
                    key={index}
                    className="w-12 h-12 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-blue-400 transition-colors"
                    onClick={() => selectedLetters[index] && handleRemoveLetter(index)}
                  >
                    {selectedLetters[index] && (
                      <span className="text-xl font-bold text-blue-600 animate-fadeIn">{selectedLetters[index]}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Letras disponibles */}
            <div className="space-y-4">
              <h4 className="text-center font-semibold">Letras disponibles:</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {availableLetters.map((letter, index) => (
                  <button
                    key={`${letter}-${index}`}
                    className={`w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-110 ${
                      animatingLetters.includes(index) ? "animate-bounce" : ""
                    }`}
                    onClick={() => handleLetterClick(letter, index)}
                  >
                    {letter}
                  </button>
                ))}
              </div>
            </div>

            {/* Controles */}
            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={shuffleLetters} size="sm">
                <Shuffle className="w-4 h-4 mr-2" />
                Mezclar
              </Button>
              <Button variant="outline" onClick={resetWord} size="sm">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reiniciar
              </Button>
              <Button variant="outline" onClick={() => setShowHint(true)} size="sm" disabled={showHint}>
                <Lightbulb className="w-4 h-4 mr-2" />
                Pista
              </Button>
            </div>

            {/* Botón de verificar */}
            <div className="flex justify-center">
              <Button
                onClick={checkWord}
                disabled={selectedLetters.length !== currentWord.word.length}
                size="lg"
                className={selectedLetters.length === currentWord.word.length ? "animate-pulse" : ""}
              >
                Verificar Palabra
              </Button>
            </div>
          </>
        )}

        {/* Resultado completado */}
        {isCompleted && (
          <div className="text-center space-y-4 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
            <div className="text-4xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-green-600">¡Todas las palabras completadas!</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Palabras formadas:</span>
                <div className="font-bold">
                  {completedWords.length + 1}/{targetWords.length}
                </div>
              </div>
              <div>
                <span className="text-gray-600">Puntuación final:</span>
                <div className="font-bold">{score + currentWord.difficulty * 25 + (showHint ? 0 : 10)}</div>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {[...completedWords, selectedLetters.join("")].map((word, index) => (
                <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {word}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Progreso de palabras completadas */}
        {completedWords.length > 0 && !isCompleted && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <h4 className="font-semibold text-green-800 mb-2">Palabras completadas:</h4>
            <div className="flex flex-wrap gap-2">
              {completedWords.map((word, index) => (
                <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                  {word} ✓
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </Card>
  )
}
