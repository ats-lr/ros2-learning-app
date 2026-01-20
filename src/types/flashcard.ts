import type { CategoryId } from './category'

export type ConfidenceLevel = 'again' | 'hard' | 'good' | 'easy'

export interface FlashCard {
  id: string
  category: CategoryId
  front: string
  back: string
  source?: string
  sourceUrl?: string
  codeExample?: string
  tags?: string[]
}

export interface CardReview {
  cardId: string
  confidence: ConfidenceLevel
  timestamp: number
}

export interface CardProgress {
  cardId: string
  reviewCount: number
  lastReviewed?: number
  nextReviewDate?: number
  easeFactor: number
}
