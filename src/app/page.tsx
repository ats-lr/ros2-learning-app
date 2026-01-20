'use client'

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { categories } from '@/data/categories'
import { quizzes } from '@/data/quizzes'
import { flashcards } from '@/data/flashcards'
import { useProgressStore } from '@/store/progressStore'

export default function Dashboard() {
  const { progress, getAccuracyRate, getTotalAccuracyRate, getWeakCategories, getTotalQuestions } = useProgressStore()
  const totalAccuracy = getTotalAccuracyRate()
  const weakCategories = getWeakCategories()
  const totalQuestions = getTotalQuestions()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">🤖 ROS 2 学習ダッシュボード</h1>
        <p className="text-muted-foreground">
          ROS 2ロボット開発者を目指して学習しましょう - 公式ドキュメントに基づく問題集
        </p>
      </div>

      <Alert>
        <AlertDescription>
          このアプリの問題は <a href="https://docs.ros.org/" target="_blank" rel="noopener noreferrer" className="font-medium underline">ROS 2公式ドキュメント</a> に基づいて作成されています。
          クイズ {quizzes.length}問、フラッシュカード {flashcards.length}枚を収録。
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>総回答数</CardDescription>
            <CardTitle className="text-4xl">{totalQuestions}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>総合正解率</CardDescription>
            <CardTitle className="text-4xl">{totalAccuracy}%</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={totalAccuracy} className="h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>クイズ数</CardDescription>
            <CardTitle className="text-4xl">{quizzes.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>弱点カテゴリ</CardDescription>
            <CardTitle className="text-4xl">{weakCategories.length}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>クイック学習</CardTitle>
            <CardDescription>すぐに学習を始める</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button asChild>
              <Link href="/quiz">クイズを開始</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/flashcard">フラッシュカード</Link>
            </Button>
          </CardContent>
        </Card>

        {weakCategories.length > 0 && (
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle>弱点を克服しよう</CardTitle>
              <CardDescription>正解率60%未満のカテゴリ</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {weakCategories.map(catId => {
                const cat = categories.find(c => c.id === catId)
                return cat ? (
                  <Link key={catId} href={`/quiz/${catId}`}>
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-accent"
                      style={{ borderColor: cat.color }}
                    >
                      {cat.icon} {cat.nameJa} ({getAccuracyRate(catId)}%)
                    </Badge>
                  </Link>
                ) : null
              })}
            </CardContent>
          </Card>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">カテゴリ別進捗</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map(category => {
            const catProgress = progress.categories[category.id]
            const accuracy = getAccuracyRate(category.id)
            return (
              <Card key={category.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant="secondary"
                      style={{ backgroundColor: category.color, color: 'white' }}
                    >
                      {category.icon} {category.level}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {catProgress.totalQuestions}問
                    </span>
                  </div>
                  <CardTitle className="text-lg">{category.nameJa}</CardTitle>
                  <CardDescription className="text-xs">
                    {category.descriptionJa}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>正解率</span>
                    <span className="font-medium">{accuracy}%</span>
                  </div>
                  <Progress value={accuracy} className="h-2" />
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline" asChild className="flex-1">
                      <Link href={`/quiz/${category.id}`}>クイズ</Link>
                    </Button>
                    <Button size="sm" variant="outline" asChild className="flex-1">
                      <Link href={`/flashcard/${category.id}`}>カード</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
