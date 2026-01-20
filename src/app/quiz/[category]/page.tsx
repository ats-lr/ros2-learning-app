'use client'

import { useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { ChoiceQuestion } from '@/components/quiz/ChoiceQuestion'
import { FillBlankQuestion } from '@/components/quiz/FillBlankQuestion'
import { QuizResult } from '@/components/quiz/QuizResult'
import { useQuizStore } from '@/store/quizStore'
import { useProgressStore } from '@/store/progressStore'
import { getCategoryById } from '@/data/categories'
import type { CategoryId, ChoiceQuestion as ChoiceQuestionType, FillBlankQuestion as FillBlankQuestionType } from '@/types'

export default function QuizPage() {
  const params = useParams()
  const categoryId = params.category as string
  const category = categoryId !== 'all' ? getCategoryById(categoryId) : null

  const {
    questions,
    currentIndex,
    isComplete,
    startQuiz,
    submitAnswer,
    nextQuestion,
    getCurrentQuestion,
    getScore
  } = useQuizStore()

  const { recordAnswer } = useProgressStore()

  useEffect(() => {
    const catId = categoryId !== 'all' ? categoryId as CategoryId : undefined
    startQuiz(catId, 5)
  }, [categoryId, startQuiz])

  const currentQuestion = getCurrentQuestion()
  const score = getScore()
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0

  const handleAnswer = (answer: string | string[]): boolean => {
    const isCorrect = submitAnswer(answer)
    if (currentQuestion) {
      recordAnswer(currentQuestion.category, isCorrect)
    }
    return isCorrect
  }

  const handleRetry = () => {
    const catId = categoryId !== 'all' ? categoryId as CategoryId : undefined
    startQuiz(catId, 5)
  }

  if (isComplete) {
    return (
      <QuizResult
        score={score}
        categoryId={categoryId !== 'all' ? categoryId as CategoryId : undefined}
        onRetry={handleRetry}
      />
    )
  }

  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">読み込み中...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {category ? (
              <Badge style={{ backgroundColor: category.color, color: 'white' }}>
                {category.icon} {category.nameJa}
              </Badge>
            ) : (
              <Badge variant="secondary">全カテゴリ</Badge>
            )}
            <Badge variant="outline">
              {currentQuestion.difficulty === 'easy' ? '易' : currentQuestion.difficulty === 'medium' ? '中' : '難'}
            </Badge>
          </div>
          <span className="text-sm text-muted-foreground">
            問題 {currentIndex + 1} / {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {currentQuestion.type === 'choice' ? (
        <ChoiceQuestion
          question={currentQuestion as ChoiceQuestionType}
          onAnswer={(answer) => handleAnswer(answer)}
          onNext={nextQuestion}
        />
      ) : (
        <FillBlankQuestion
          question={currentQuestion as FillBlankQuestionType}
          onAnswer={(answer) => handleAnswer(answer)}
          onNext={nextQuestion}
        />
      )}
    </div>
  )
}
