"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import type { MissionBlock, MemoryBlockConfig, MemoryCard } from "../../types"

interface MemoryBlockProps {
  block: MissionBlock
  onComplete: (score: number, answers: any) => void
}

export function MemoryBlock({ block, onComplete }: MemoryBlockProps) {
  const config = block.config as MemoryBlockConfig
  const [flippedCards, setFlippedCards] = useState<string[]>([])
  const [matchedCards, setMatchedCards] = useState<string[]>([])
  const [shuffledCards, setShuffledCards] = useState<MemoryCard[]>([])
  const [attempts, setAttempts] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [isProcessingMatch, setIsProcessingMatch] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      if (!config.cards || !Array.isArray(config.cards) || config.cards.length === 0) {
        throw new Error("No hay tarjetas configuradas para este juego de memoria")
      }

      const shuffled = [...config.cards].sort(() => Math.random() - 0.5)
      setShuffledCards(shuffled)
    } catch (err) {
      console.error("Error al inicializar el juego de memoria:", err)
      setError("No se pudieron cargar las tarjetas. Por favor, intenta nuevamente.")
    }
  }, [config.cards])

  const handleCardClick = (cardId: string) => {
    if (isProcessingMatch) return
    if (flippedCards.includes(cardId) || matchedCards.includes(cardId) || flippedCards.length >= 2) {
      return
    }

    const newFlippedCards = [...flippedCards, cardId]
    setFlippedCards(newFlippedCards)

    if (newFlippedCards.length === 2) {
      setAttempts((prev) => prev + 1)
      setIsProcessingMatch(true)

      const [firstCard, secondCard] = newFlippedCards
      const firstCardData = config.cards.find((c) => c.id === firstCard)
      const secondCardData = config.cards.find((c) => c.id === secondCard)

      if (firstCardData?.matchId === secondCardData?.matchId) {
        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstCard, secondCard])
          setFlippedCards([])
          setIsProcessingMatch(false)
        }, 1000)
      } else {
        setTimeout(() => {
          setFlippedCards([])
          setIsProcessingMatch(false)
        }, 1500)
      }
    }
  }

  useEffect(() => {
    if (matchedCards.length > 0 && config.cards && matchedCards.length === config.cards.length && !isCompleted) {
      setIsCompleted(true)
    }
  }, [matchedCards, config.cards, isCompleted])

  const handleContinue = () => {
    const maxScore = config.points
    const penalty = Math.max(0, attempts - config.cards.length / 2) * 5
    const finalScore = Math.max(maxScore - penalty, maxScore * 0.3)
    onComplete(Math.round(finalScore), { attempts, matches: matchedCards.length / 2 })
  }

  if (error) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Error en el Juego de Memoria</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <p>Por favor, intenta nuevamente o continúa con la siguiente actividad.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {config.title}
          {isCompleted && <CheckCircle className="w-5 h-5 text-green-500" />}
        </CardTitle>
        <div className="flex justify-between text-sm text-gray-500">
          <span>Intentos: {attempts}</span>
          <span>
            Parejas encontradas: {matchedCards.length / 2} / {config.cards?.length / 2 || 0}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
          {shuffledCards.map((card) => {
            const isFlipped = flippedCards.includes(card.id) || matchedCards.includes(card.id)
            const isMatched = matchedCards.includes(card.id)

            return (
              <div
                key={card.id}
                className={`
                  aspect-square rounded-lg border-2 cursor-pointer transition-all duration-300 flex items-center justify-center text-center p-2 overflow-hidden
                  ${
                    isFlipped
                      ? isMatched
                        ? "bg-green-100 border-green-300"
                        : "bg-blue-100 border-blue-300"
                      : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                  }
                `}
                onClick={() => handleCardClick(card.id)}
              >
                {isFlipped ? (
                  <div className="w-full h-full flex flex-col items-center justify-center">
                    {card.image ? (
                      <div className="w-full h-full flex flex-col items-center justify-center">
                        <img
                          src={card.image || "/placeholder.svg"}
                          alt={card.content}
                          className="max-w-full max-h-16 object-contain mb-1"
                          onError={(e) => {
                            // Si la imagen falla al cargar, ocultar el elemento img
                            e.currentTarget.style.display = "none"
                          }}
                        />
                        <span className="text-xs font-medium text-center">{card.content}</span>
                      </div>
                    ) : (
                      <span className="text-sm font-medium">{card.content}</span>
                    )}
                  </div>
                ) : (
                  <span className="text-2xl">?</span>
                )}
              </div>
            )
          })}
        </div>

        {isCompleted && (
          <div className="text-center mt-6 space-y-4">
            <p className="text-lg font-semibold text-green-600">¡Completado en {attempts} intentos!</p>
            <Button onClick={handleContinue} className="mt-4">
              Continuar
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
