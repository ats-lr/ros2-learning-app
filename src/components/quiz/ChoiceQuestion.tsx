'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { ChoiceQuestion as ChoiceQuestionType } from '@/types'

interface Props {
  question: ChoiceQuestionType
  onAnswer: (answer: string) => boolean
  onNext: () => void
}

export function ChoiceQuestion({ question, onAnswer, onNext }: Props) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleSelect = (index: number) => {
    if (isAnswered) return
    setSelectedIndex(index)
  }

  const handleSubmit = () => {
    if (selectedIndex === null) return
    const correct = onAnswer(selectedIndex.toString())
    setIsCorrect(correct)
    setIsAnswered(true)
  }

  const handleNext = () => {
    setSelectedIndex(null)
    setIsAnswered(false)
    setIsCorrect(false)
    onNext()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg leading-relaxed">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={isAnswered}
              className={cn(
                'w-full p-4 text-left rounded-lg border transition-colors',
                selectedIndex === index && !isAnswered && 'border-primary bg-primary/5',
                isAnswered && index === question.correctIndex && 'border-green-500 bg-green-50 dark:bg-green-950',
                isAnswered && selectedIndex === index && index !== question.correctIndex && 'border-red-500 bg-red-50 dark:bg-red-950',
                !isAnswered && selectedIndex !== index && 'hover:border-primary/50 hover:bg-accent'
              )}
            >
              <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
              {option}
            </button>
          ))}
        </div>

        {isAnswered && (
          <div className={cn(
            'p-4 rounded-lg',
            isCorrect ? 'bg-green-50 dark:bg-green-950' : 'bg-red-50 dark:bg-red-950'
          )}>
            <p className={cn(
              'font-medium mb-2',
              isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'
            )}>
              {isCorrect ? '正解!' : '不正解'}
            </p>
            <p className="text-sm text-muted-foreground mb-2">{question.explanation}</p>
            {question.source && (
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="text-xs">
                  出典: {question.source}
                </Badge>
                {question.sourceUrl && (
                  <a
                    href={question.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-500 hover:underline"
                  >
                    詳細を見る
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        <div className="flex justify-end gap-2">
          {!isAnswered ? (
            <Button onClick={handleSubmit} disabled={selectedIndex === null}>
              回答する
            </Button>
          ) : (
            <Button onClick={handleNext}>
              次の問題へ
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
