'use client'

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { categories, getCategoriesByLevel } from '@/data/categories'
import { getFlashcardsByCategory } from '@/data/flashcards'

export default function FlashcardIndexPage() {
  const beginnerCategories = getCategoriesByLevel('beginner')
  const intermediateCategories = getCategoriesByLevel('intermediate')
  const advancedCategories = getCategoriesByLevel('advanced')

  const renderCategoryCards = (cats: typeof categories) => (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {cats.map(category => {
        const cardCount = getFlashcardsByCategory(category.id).length
        return (
          <Card key={category.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge style={{ backgroundColor: category.color, color: 'white' }}>
                  {category.icon} {category.level}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {cardCount}枚
                </span>
              </div>
              <CardTitle>{category.nameJa}</CardTitle>
              <CardDescription>{category.descriptionJa}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href={`/flashcard/${category.id}`}>
                  学習を開始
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
        <h1 className="text-3xl font-bold mb-2">フラッシュカード</h1>
        <p className="text-muted-foreground">
          カテゴリを選んで用語を暗記しましょう - コード例付き
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>全カテゴリ混合</CardTitle>
          <CardDescription>すべてのカテゴリからランダムに出題されます</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/flashcard/all">混合学習を開始</Link>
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
