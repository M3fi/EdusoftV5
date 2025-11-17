"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { CheckCircle, XCircle, Lightbulb } from "lucide-react"
import type { MissionBlock, QuizBlockConfig, Question } from "../../types"

interface QuizBlockProps {
  block: MissionBlock
  onComplete: (score: number, answers: any) => void
}

export function QuizBlock({ block, onComplete }: QuizBlockProps) {
  const config = block.config as QuizBlockConfig
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  const currentQuestion = config.questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === config.questions.length - 1

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }))
  }

  const handleNext = () => {
    if (isLastQuestion) {
      calculateScore()
    } else {
      setCurrentQuestionIndex((prev) => prev + 1)
      // Asegurarse de que no haya respuesta preseleccionada al cambiar de pregunta
      const nextQuestionId = config.questions[currentQuestionIndex + 1].id
      if (!answers[nextQuestionId]) {
        // Solo reiniciamos si no hay una respuesta guardada para la siguiente pregunta
        const updatedAnswers = { ...answers }
        delete updatedAnswers[nextQuestionId]
        setAnswers(updatedAnswers)
      }
    }
  }

  const calculateScore = () => {
    let totalScore = 0
    config.questions.forEach((question) => {
      const userAnswer = answers[question.id]
      const isCorrect = checkAnswer(question, userAnswer)
      if (isCorrect) {
        totalScore += question.points
      }
    })
    setScore(totalScore)
    setShowResults(true)
  }

  const checkAnswer = (question: Question, userAnswer: any) => {
    if (question.type === "short_answer") {
      return userAnswer?.toLowerCase().trim() === question.correctAnswer.toString().toLowerCase()
    }
    return userAnswer === question.correctAnswer
  }

  const handleComplete = () => {
    onComplete(score, answers)
  }

  const renderQuestion = (question: Question) => {
    switch (question.type) {
      case "multiple_choice":
        return (
          <RadioGroup
            value={answers[question.id] !== undefined ? answers[question.id].toString() : ""}
            onValueChange={(value) => handleAnswer(question.id, Number.parseInt(value, 10))}
          >
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`}>{option}</Label>
              </div>
            ))}
          </RadioGroup>
        )

      case "true_false":
        return (
          <RadioGroup
            value={answers[question.id] !== undefined ? answers[question.id] : undefined}
            onValueChange={(value) => handleAnswer(question.id, value)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="true" id="true" />
              <Label htmlFor="true">Verdadero</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="false" id="false" />
              <Label htmlFor="false">Falso</Label>
            </div>
          </RadioGroup>
        )

      case "short_answer":
        return (
          <Input
            placeholder="Escribe tu respuesta..."
            value={answers[question.id] || ""}
            onChange={(e) => handleAnswer(question.id, e.target.value)}
          />
        )

      default:
        return <p>Tipo de pregunta no soportado</p>
    }
  }

  if (showResults) {
    const percentage = (score / config.questions.reduce((sum, q) => sum + q.points, 0)) * 100
    const passed = percentage >= config.passingScore

    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {config.title}
            {passed ? <CheckCircle className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-red-500" />}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className={`text-4xl font-bold ${passed ? "text-green-600" : "text-red-600"}`}>
              {Math.round(percentage)}%
            </div>
            <p className="text-lg">{passed ? "¡Excelente trabajo!" : "Necesitas practicar más"}</p>
            <p className="text-gray-600">
              Obtuviste {score} de {config.questions.reduce((sum, q) => sum + q.points, 0)} puntos
            </p>
          </div>

          {config.showCorrectAnswers && (
            <div className="space-y-4">
              <h4 className="font-semibold">Respuestas:</h4>
              {config.questions.map((question, index) => {
                const userAnswer = answers[question.id]
                const isCorrect = checkAnswer(question, userAnswer)

                return (
                  <div key={question.id} className="border rounded-lg p-4">
                    <div className="flex items-start gap-2 mb-2">
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium">{question.text}</p>
                        {!isCorrect && question.explanation && (
                          <div className="mt-2 p-2 bg-blue-50 rounded flex items-start gap-2">
                            <Lightbulb className="w-4 h-4 text-blue-500 mt-0.5" />
                            <p className="text-sm text-blue-700">{question.explanation}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          <div className="flex justify-center">
            <Button onClick={handleComplete}>Continuar</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{config.title}</CardTitle>
        <div className="flex justify-between text-sm text-gray-500">
          <span>
            Pregunta {currentQuestionIndex + 1} de {config.questions.length}
          </span>
          <span>{currentQuestion.points} puntos</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-4">{currentQuestion.text}</h3>

          {/* Mostrar imagen de la pregunta si existe */}
          {currentQuestion.image && (
            <div className="mb-4 flex justify-center">
              <img
                src={currentQuestion.image || "/placeholder.svg"}
                alt="Imagen de la pregunta"
                className="max-w-full h-auto max-h-64 object-contain rounded-lg border"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                }}
              />
            </div>
          )}

          {renderQuestion(currentQuestion)}
        </div>

        <div className="flex justify-center">
          <Button
            onClick={handleNext}
            disabled={
              answers[currentQuestion.id] === undefined ||
              answers[currentQuestion.id] === null ||
              answers[currentQuestion.id] === ""
            }
            className={
              answers[currentQuestion.id] === undefined ||
              answers[currentQuestion.id] === null ||
              answers[currentQuestion.id] === ""
                ? "opacity-50 cursor-not-allowed"
                : ""
            }
          >
            {isLastQuestion ? "Finalizar Quiz" : "Continuar"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
