'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { FlashCard as FlashCardType } from '@/types'

interface Props {
  card: FlashCardType
  isFlipped: boolean
  onFlip: () => void
}

export function FlashCard({ card, isFlipped, onFlip }: Props) {
  return (
    <div
      className="perspective-1000 w-full max-w-lg mx-auto cursor-pointer"
      onClick={onFlip}
    >
      <div
        className={cn(
          'relative transition-transform duration-500 transform-style-3d',
          isFlipped && 'rotate-y-180'
        )}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Front */}
        <Card
          className="min-h-[300px] flex items-center justify-center backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <CardContent className="p-8 text-center">
            <p className="text-2xl font-bold">{card.front}</p>
            <p className="text-sm text-muted-foreground mt-4">
              クリックして裏面を見る
            </p>
          </CardContent>
        </Card>

        {/* Back */}
        <Card
          className="min-h-[300px] flex flex-col justify-center absolute inset-0 backface-hidden overflow-auto"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <CardContent className="p-6 space-y-4">
            <p className="text-base leading-relaxed">{card.back}</p>

            {card.codeExample && (
              <div className="bg-slate-900 text-slate-50 p-3 rounded-md overflow-x-auto">
                <pre className="text-sm font-mono whitespace-pre-wrap">
                  {card.codeExample}
                </pre>
              </div>
            )}

            {card.source && (
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {card.source}
                </Badge>
                {card.sourceUrl && (
                  <a
                    href={card.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-500 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    詳細
                  </a>
                )}
              </div>
            )}

            {card.tags && card.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 justify-center">
                {card.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-muted rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
