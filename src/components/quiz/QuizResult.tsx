'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import type { CategoryId } from '@/types'
import { getCategoryById } from '@/data/categories'

interface Props {
  score: { correct: number; total: number; percentage: number }
  categoryId?: CategoryId
  onRetry: () => void
}

export function QuizResult({ score, categoryId, onRetry }: Props) {
  const category = categoryId ? getCategoryById(categoryId) : null

  const getMessage = () => {
    if (score.percentage >= 80) {
      return { text: '素晴らしい! ロボット開発者として十分な知識があります!', color: 'text-green-600 dark:text-green-400' }
    } else if (score.percentage >= 60) {
      return { text: '良い結果です! もう少し復習すれば完璧です', color: 'text-yellow-600 dark:text-yellow-400' }
    } else {
      return { text: '公式ドキュメントを確認して再挑戦しましょう!', color: 'text-red-600 dark:text-red-400' }
    }
  }

  const message = getMessage()

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">クイズ結果</CardTitle>
        {category && (
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            <span>{category.icon}</span>
            <span>{category.nameJa}</span>
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <p className="text-6xl font-bold mb-2">{score.percentage}%</p>
          <p className="text-muted-foreground">
            {score.total}問中{score.correct}問正解
          </p>
        </div>

        <Progress value={score.percentage} className="h-3" />

        <div className="text-center">
          <p className={`font-medium ${message.color}`}>
            {message.text}
          </p>
        </div>

        <div className="flex gap-2">
          <Button onClick={onRetry} variant="outline" className="flex-1">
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
