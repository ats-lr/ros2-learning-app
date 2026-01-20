import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CategoryId, CategoryProgress, UserProgress } from '@/types'
import { categories } from '@/data/categories'

interface ProgressState {
  progress: UserProgress
  recordAnswer: (categoryId: CategoryId, isCorrect: boolean) => void
  getAccuracyRate: (categoryId: CategoryId) => number
  getTotalAccuracyRate: () => number
  getWeakCategories: () => CategoryId[]
  getTotalQuestions: () => number
  resetProgress: () => void
}

const initialCategoryProgress = (): Record<CategoryId, CategoryProgress> => {
  const progress: Partial<Record<CategoryId, CategoryProgress>> = {}
  categories.forEach(cat => {
    progress[cat.id] = {
      categoryId: cat.id,
      totalQuestions: 0,
      correctAnswers: 0,
      incorrectAnswers: 0
    }
  })
  return progress as Record<CategoryId, CategoryProgress>
}

const initialProgress: UserProgress = {
  categories: initialCategoryProgress(),
  totalStudyTime: 0,
  streakDays: 0
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: initialProgress,

      recordAnswer: (categoryId, isCorrect) => {
        set(state => {
          const categoryProgress = state.progress.categories[categoryId]
          return {
            progress: {
              ...state.progress,
              categories: {
                ...state.progress.categories,
                [categoryId]: {
                  ...categoryProgress,
                  totalQuestions: categoryProgress.totalQuestions + 1,
                  correctAnswers: categoryProgress.correctAnswers + (isCorrect ? 1 : 0),
                  incorrectAnswers: categoryProgress.incorrectAnswers + (isCorrect ? 0 : 1),
                  lastAttemptedAt: Date.now()
                }
              },
              lastStudyDate: new Date().toISOString().split('T')[0]
            }
          }
        })
      },

      getAccuracyRate: (categoryId) => {
        const { progress } = get()
        const categoryProgress = progress.categories[categoryId]
        if (categoryProgress.totalQuestions === 0) return 0
        return Math.round((categoryProgress.correctAnswers / categoryProgress.totalQuestions) * 100)
      },

      getTotalAccuracyRate: () => {
        const { progress } = get()
        let total = 0
        let correct = 0
        Object.values(progress.categories).forEach(cat => {
          total += cat.totalQuestions
          correct += cat.correctAnswers
        })
        if (total === 0) return 0
        return Math.round((correct / total) * 100)
      },

      getWeakCategories: () => {
        const { progress, getAccuracyRate } = get()
        return (Object.keys(progress.categories) as CategoryId[])
          .filter(id => {
            const cat = progress.categories[id]
            return cat.totalQuestions >= 3 && getAccuracyRate(id) < 60
          })
          .sort((a, b) => getAccuracyRate(a) - getAccuracyRate(b))
      },

      getTotalQuestions: () => {
        const { progress } = get()
        return Object.values(progress.categories).reduce(
          (sum, cat) => sum + cat.totalQuestions,
          0
        )
      },

      resetProgress: () => {
        set({ progress: initialProgress })
      }
    }),
    {
      name: 'ros2-progress'
    }
  )
)
