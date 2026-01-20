import type { CategoryId } from './category'

export type QuestionType = 'choice' | 'fill-blank' | 'multi-choice'

export interface BaseQuestion {
  id: string
  category: CategoryId
  question: string
  explanation: string
  difficulty: 'easy' | 'medium' | 'hard'
  source?: string
  sourceUrl?: string
}

export interface ChoiceQuestion extends BaseQuestion {
  type: 'choice'
  options: string[]
  correctIndex: number
}

export interface MultiChoiceQuestion extends BaseQuestion {
  type: 'multi-choice'
  options: string[]
  correctIndices: number[]
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill-blank'
  blanks: string[]
  acceptableAnswers?: string[][]
}

export type Question = ChoiceQuestion | MultiChoiceQuestion | FillBlankQuestion

export interface QuizResult {
  questionId: string
  isCorrect: boolean
  userAnswer: string | string[] | number[]
  timestamp: number
}

export interface QuizSession {
  id: string
  category: CategoryId | 'all'
  questions: Question[]
  results: QuizResult[]
  startedAt: number
  completedAt?: number
}
