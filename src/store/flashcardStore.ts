import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FlashCard, ConfidenceLevel, CardProgress, CategoryId } from '@/types'
import { getRandomFlashcards } from '@/data/flashcards'

interface FlashcardState {
  cards: FlashCard[]
  currentIndex: number
  isFlipped: boolean
  cardProgress: Record<string, CardProgress>
  startSession: (categoryId?: CategoryId, count?: number) => void
  flipCard: () => void
  rateCard: (confidence: ConfidenceLevel) => void
  nextCard: () => void
  prevCard: () => void
  getCurrentCard: () => FlashCard | null
  getSessionProgress: () => { current: number; total: number }
  resetSession: () => void
}

const getNextReviewDate = (confidence: ConfidenceLevel, easeFactor: number): number => {
  const now = Date.now()
  const day = 24 * 60 * 60 * 1000
  switch (confidence) {
    case 'again': return now + day * 0.5
    case 'hard': return now + day * 1
    case 'good': return now + day * 3 * easeFactor
    case 'easy': return now + day * 7 * easeFactor
  }
}

const getNewEaseFactor = (current: number, confidence: ConfidenceLevel): number => {
  switch (confidence) {
    case 'again': return Math.max(1.3, current - 0.2)
    case 'hard': return Math.max(1.3, current - 0.15)
    case 'good': return current
    case 'easy': return current + 0.15
  }
}

export const useFlashcardStore = create<FlashcardState>()(
  persist(
    (set, get) => ({
      cards: [],
      currentIndex: 0,
      isFlipped: false,
      cardProgress: {},

      startSession: (categoryId, count = 10) => {
        const cards = getRandomFlashcards(count, categoryId)
        set({
          cards,
          currentIndex: 0,
          isFlipped: false
        })
      },

      flipCard: () => {
        set(state => ({ isFlipped: !state.isFlipped }))
      },

      rateCard: (confidence) => {
        const { cards, currentIndex, cardProgress } = get()
        const card = cards[currentIndex]
        if (!card) return

        const existingProgress = cardProgress[card.id] ?? {
          cardId: card.id,
          reviewCount: 0,
          easeFactor: 2.5
        }

        const newEaseFactor = getNewEaseFactor(existingProgress.easeFactor, confidence)
        const nextReviewDate = getNextReviewDate(confidence, newEaseFactor)

        set({
          cardProgress: {
            ...cardProgress,
            [card.id]: {
              ...existingProgress,
              reviewCount: existingProgress.reviewCount + 1,
              lastReviewed: Date.now(),
              nextReviewDate,
              easeFactor: newEaseFactor
            }
          }
        })
      },

      nextCard: () => {
        const { currentIndex, cards } = get()
        if (currentIndex < cards.length - 1) {
          set({ currentIndex: currentIndex + 1, isFlipped: false })
        }
      },

      prevCard: () => {
        const { currentIndex } = get()
        if (currentIndex > 0) {
          set({ currentIndex: currentIndex - 1, isFlipped: false })
        }
      },

      getCurrentCard: () => {
        const { cards, currentIndex } = get()
        return cards[currentIndex] ?? null
      },

      getSessionProgress: () => {
        const { currentIndex, cards } = get()
        return { current: currentIndex + 1, total: cards.length }
      },

      resetSession: () => {
        set({
          cards: [],
          currentIndex: 0,
          isFlipped: false
        })
      }
    }),
    {
      name: 'ros2-flashcards',
      partialize: (state) => ({ cardProgress: state.cardProgress })
    }
  )
)
