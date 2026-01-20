import { create } from 'zustand'
import type { Question, QuizResult, CategoryId } from '@/types'
import { getRandomQuizzes } from '@/data/quizzes'

interface QuizState {
  questions: Question[]
  currentIndex: number
  results: QuizResult[]
  isComplete: boolean
  startQuiz: (categoryId?: CategoryId, count?: number) => void
  submitAnswer: (answer: string | string[] | number[]) => boolean
  nextQuestion: () => void
  getCurrentQuestion: () => Question | null
  getScore: () => { correct: number; total: number; percentage: number }
  resetQuiz: () => void
}

export const useQuizStore = create<QuizState>((set, get) => ({
  questions: [],
  currentIndex: 0,
  results: [],
  isComplete: false,

  startQuiz: (categoryId, count = 5) => {
    const questions = getRandomQuizzes(count, categoryId)
    set({
      questions,
      currentIndex: 0,
      results: [],
      isComplete: false
    })
  },

  submitAnswer: (answer) => {
    const { questions, currentIndex, results } = get()
    const question = questions[currentIndex]
    if (!question) return false

    let isCorrect = false

    if (question.type === 'choice') {
      const answerIndex = typeof answer === 'string' ? parseInt(answer, 10) : (answer as number[])[0]
      isCorrect = answerIndex === question.correctIndex
    } else if (question.type === 'multi-choice') {
      const answerIndices = answer as number[]
      isCorrect =
        answerIndices.length === question.correctIndices.length &&
        answerIndices.every(i => question.correctIndices.includes(i))
    } else if (question.type === 'fill-blank') {
      const answers = Array.isArray(answer) ? answer as string[] : [answer as string]
      const acceptable = question.acceptableAnswers || question.blanks.map(b => [b])
      isCorrect = question.blanks.every((blank, i) => {
        const userAnswer = answers[i]?.toLowerCase().trim()
        const validAnswers = acceptable[i] || [blank]
        return validAnswers.some(va => va.toLowerCase().trim() === userAnswer)
      })
    }

    const result: QuizResult = {
      questionId: question.id,
      isCorrect,
      userAnswer: answer,
      timestamp: Date.now()
    }

    set({ results: [...results, result] })
    return isCorrect
  },

  nextQuestion: () => {
    const { currentIndex, questions } = get()
    if (currentIndex < questions.length - 1) {
      set({ currentIndex: currentIndex + 1 })
    } else {
      set({ isComplete: true })
    }
  },

  getCurrentQuestion: () => {
    const { questions, currentIndex } = get()
    return questions[currentIndex] ?? null
  },

  getScore: () => {
    const { results, questions } = get()
    const correct = results.filter(r => r.isCorrect).length
    const total = questions.length
    return {
      correct,
      total,
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0
    }
  },

  resetQuiz: () => {
    set({
      questions: [],
      currentIndex: 0,
      results: [],
      isComplete: false
    })
  }
}))
