'use client'

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { categories, getCategoriesByLevel } from '@/data/categories'
import { getQuizzesByCategory } from '@/data/quizzes'
import { useProgressStore } from '@/store/progressStore'

export default function QuizIndexPage() {
  const { getAccuracyRate } = useProgressStore()

  const beginnerCategories = getCategoriesByLevel('beginner')
  const intermediateCategories = getCategoriesByLevel('intermediate')
  const advancedCategories = getCategoriesByLevel('advanced')

  const renderCategoryCards = (cats: typeof categories) => (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {cats.map(category => {
        const quizCount = getQuizzesByCategory(category.id).length
        const accuracy = getAccuracyRate(category.id)
        return (
          <Card key={category.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge style={{ backgroundColor: category.color, color: 'white' }}>
                  {category.icon} {category.level}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {quizCount}問
                </span>
              </div>
              <CardTitle>{category.nameJa}</CardTitle>
              <CardDescription>{category.descriptionJa}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span>現在の正解率</span>
                <span className="font-medium">{accuracy}%</span>
              </div>
              <Button asChild className="w-full">
                <Link href={`/quiz/${category.id}`}>
                  クイズを開始
                </Link>
              </Button>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">クイズ</h1>
        <p className="text-muted-foreground">
          カテゴリを選んでクイズに挑戦しましょう - ROS 2公式ドキュメントに基づく問題
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>全カテゴリ混合クイズ</CardTitle>
          <CardDescription>すべてのカテゴリからランダムに出題されます</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/quiz/all">混合クイズを開始</Link>
          </Button>
        </CardContent>
      </Card>

      <Tabs defaultValue="beginner">
        <TabsList>
          <TabsTrigger value="beginner">初級 ({beginnerCategories.length})</TabsTrigger>
          <TabsTrigger value="intermediate">中級 ({intermediateCategories.length})</TabsTrigger>
          <TabsTrigger value="advanced">上級 ({advancedCategories.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="beginner" className="mt-4">
          {renderCategoryCards(beginnerCategories)}
        </TabsContent>
        <TabsContent value="intermediate" className="mt-4">
          {renderCategoryCards(intermediateCategories)}
        </TabsContent>
        <TabsContent value="advanced" className="mt-4">
          {renderCategoryCards(advancedCategories)}
        </TabsContent>
      </Tabs>
    </div>
  )
}
