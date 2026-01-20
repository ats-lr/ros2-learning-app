'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { FillBlankQuestion as FillBlankQuestionType } from '@/types'

interface Props {
  question: FillBlankQuestionType
  onAnswer: (answer: string[]) => boolean
  onNext: () => void
}

export function FillBlankQuestion({ question, onAnswer, onNext }: Props) {
  const [answers, setAnswers] = useState<string[]>(new Array(question.blanks.length).fill(''))
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const handleChange = (index: number, value: string) => {
    const newAnswers = [...answers]
    newAnswers[index] = value
    setAnswers(newAnswers)
  }

  const handleSubmit = () => {
    if (answers.some(a => !a.trim())) return
    const correct = onAnswer(answers)
    setIsCorrect(correct)
    setIsAnswered(true)
  }

  const handleNext = () => {
    setAnswers(new Array(question.blanks.length).fill(''))
    setIsAnswered(false)
    setIsCorrect(false)
    onNext()
  }

  const questionParts = question.question.split('___')

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg leading-relaxed">
          <span className="flex flex-wrap items-center gap-2">
            {questionParts.map((part, index) => (
              <span key={index} className="flex items-center gap-2">
                {part}
                {index < question.blanks.length && (
                  <input
                    type="text"
                    value={answers[index]}
                    onChange={(e) => handleChange(index, e.target.value)}
                    disabled={isAnswered}
                    className={cn(
                      'w-40 px-3 py-1 border rounded-md text-base',
                      isAnswered && isCorrect && 'border-green-500 bg-green-50 dark:bg-green-950',
                      isAnswered && !isCorrect && 'border-red-500 bg-red-50 dark:bg-red-950'
                    )}
                    placeholder="回答を入力"
                  />
                )}
              </span>
            ))}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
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
            {!isCorrect && (
              <p className="text-sm mb-2">
                正解: {question.blanks.join(', ')}
              </p>
            )}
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
            <Button onClick={handleSubmit} disabled={answers.some(a => !a.trim())}>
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
