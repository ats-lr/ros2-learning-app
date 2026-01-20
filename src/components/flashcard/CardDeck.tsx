'use client'

import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { FlashCard } from './FlashCard'
import { useFlashcardStore } from '@/store/flashcardStore'
import type { ConfidenceLevel } from '@/types'
import { getCategoryById } from '@/data/categories'

const confidenceButtons: { level: ConfidenceLevel; label: string; color: string }[] = [
  { level: 'again', label: 'もう一度', color: 'bg-red-500 hover:bg-red-600' },
  { level: 'hard', label: '難しい', color: 'bg-orange-500 hover:bg-orange-600' },
  { level: 'good', label: '普通', color: 'bg-blue-500 hover:bg-blue-600' },
  { level: 'easy', label: '簡単', color: 'bg-green-500 hover:bg-green-600' }
]

interface Props {
  onComplete: () => void
}

export function CardDeck({ onComplete }: Props) {
  const {
    isFlipped,
    flipCard,
    rateCard,
    nextCard,
    prevCard,
    getCurrentCard,
    getSessionProgress
  } = useFlashcardStore()

  const currentCard = getCurrentCard()
  const { current, total } = getSessionProgress()
  const progress = total > 0 ? (current / total) * 100 : 0
  const category = currentCard ? getCategoryById(currentCard.category) : null

  const handleRate = (confidence: ConfidenceLevel) => {
    rateCard(confidence)
    if (current < total) {
      nextCard()
    } else {
      onComplete()
    }
  }

  if (!currentCard) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">カードがありません</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          {category && (
            <Badge style={{ backgroundColor: category.color, color: 'white' }}>
              {category.icon} {category.nameJa}
            </Badge>
          )}
          <span className="text-sm text-muted-foreground">
            カード {current} / {total}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <FlashCard card={currentCard} isFlipped={isFlipped} onFlip={flipCard} />

      {isFlipped && (
        <div className="space-y-4">
          <p className="text-center text-sm text-muted-foreground">
            理解度を選択してください
          </p>
          <div className="flex justify-center gap-2 flex-wrap">
            {confidenceButtons.map(({ level, label, color }) => (
              <Button
                key={level}
                onClick={() => handleRate(level)}
                className={`${color} text-white`}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-center gap-2">
        <Button
          variant="outline"
          onClick={prevCard}
          disabled={current <= 1}
        >
          前のカード
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            if (current < total) {
              nextCard()
            } else {
              onComplete()
            }
          }}
        >
          {current < total ? 'スキップ' : '終了'}
        </Button>
      </div>
    </div>
  )
}
