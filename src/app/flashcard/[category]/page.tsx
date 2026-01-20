'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CardDeck } from '@/components/flashcard/CardDeck'
import { useFlashcardStore } from '@/store/flashcardStore'
import { getCategoryById } from '@/data/categories'
import type { CategoryId } from '@/types'

export default function FlashcardPage() {
  const params = useParams()
  const categoryId = params.category as string
  const category = categoryId !== 'all' ? getCategoryById(categoryId) : null
  const [sessionKey, setSessionKey] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const { startSession, getSessionProgress } = useFlashcardStore()
  const { total } = getSessionProgress()

  useEffect(() => {
    const catId = categoryId !== 'all' ? categoryId as CategoryId : undefined
    startSession(catId, 10)
  }, [categoryId, startSession, sessionKey])

  const handleComplete = () => {
    setIsComplete(true)
  }

  const handleRetry = () => {
    setSessionKey(k => k + 1)
    setIsComplete(false)
  }

  if (isComplete) {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">セッション完了!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-center text-muted-foreground">
            {total}枚のカードを学習しました
          </p>
          <div className="flex gap-2">
            <Button onClick={handleRetry} variant="outline" className="flex-1">
              もう一度
            </Button>
            <Button asChild className="flex-1">
              <Link href="/">ダッシュボードへ</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">
          {category ? `${category.icon} ${category.nameJa} フラッシュカード` : '🎲 全カテゴリ フラッシュカード'}
        </h1>
        <p className="text-muted-foreground">
          カードをクリックして裏面を確認し、理解度を評価してください
        </p>
      </div>

      <CardDeck onComplete={handleComplete} />
    </div>
  )
}
