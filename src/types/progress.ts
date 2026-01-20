import type { CategoryId } from './category'

export interface CategoryProgress {
  categoryId: CategoryId
  totalQuestions: number
  correctAnswers: number
  incorrectAnswers: number
  lastAttemptedAt?: number
}

export interface UserProgress {
  categories: Record<CategoryId, CategoryProgress>
  totalStudyTime: number
  streakDays: number
  lastStudyDate?: string
}
