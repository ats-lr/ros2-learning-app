'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { categories } from '@/data/categories'
import { useProgressStore } from '@/store/progressStore'

export default function ProgressPage() {
  const { progress, getAccuracyRate, getTotalAccuracyRate, getWeakCategories, getTotalQuestions, resetProgress } = useProgressStore()
  const totalAccuracy = getTotalAccuracyRate()
  const weakCategories = getWeakCategories()
  const totalQuestions = getTotalQuestions()

  const totalCorrect = Object.values(progress.categories).reduce(
    (sum, cat) => sum + cat.correctAnswers,
    0
  )

  const sortedByAccuracy = [...categories].sort((a, b) => getAccuracyRate(a.id) - getAccuracyRate(b.id))
  const sortedByQuestions = [...categories].sort((a, b) =>
    progress.categories[b.id].totalQuestions - progress.categories[a.id].totalQuestions
  )

  const getSkillLevel = () => {
    if (totalQuestions < 10) return { level: '初心者', message: 'まずは10問以上解いてみましょう', color: 'text-gray-500' }
    if (totalAccuracy >= 80 && totalQuestions >= 50) return { level: 'ROS 2開発者レベル', message: 'ロボット開発の準備ができています!', color: 'text-green-500' }
    if (totalAccuracy >= 60) return { level: '学習中', message: '良い調子です。引き続き学習を続けましょう', color: 'text-yellow-500' }
    return { level: '基礎固め中', message: '公式ドキュメントを確認しながら学習しましょう', color: 'text-red-500' }
  }

  const skill = getSkillLevel()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">学習進捗</h1>
        <p className="text-muted-foreground">
          あなたの学習状況を確認しましょう
        </p>
      </div>

      <Alert>
        <AlertDescription className={skill.color}>
          <span className="font-bold">{skill.level}</span>: {skill.message}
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
            <CardDescription>正解数</CardDescription>
            <CardTitle className="text-4xl">{totalCorrect}</CardTitle>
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
            <CardDescription>弱点カテゴリ</CardDescription>
            <CardTitle className="text-4xl">{weakCategories.length}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="accuracy">
        <TabsList>
          <TabsTrigger value="accuracy">正解率順（低い順）</TabsTrigger>
          <TabsTrigger value="questions">回答数順</TabsTrigger>
        </TabsList>

        <TabsContent value="accuracy" className="space-y-4 mt-4">
          {sortedByAccuracy.map(category => {
            const catProgress = progress.categories[category.id]
            const accuracy = getAccuracyRate(category.id)
            const isWeak = weakCategories.includes(category.id)
            return (
              <Card key={category.id} className={isWeak ? 'border-destructive/50' : ''}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Badge style={{ backgroundColor: category.color, color: 'white' }}>
                        {category.icon}
                      </Badge>
                      <div>
                        <h3 className="font-medium">{category.nameJa}</h3>
                        <p className="text-sm text-muted-foreground">{category.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{accuracy}%</p>
                      <p className="text-sm text-muted-foreground">
                        {catProgress.correctAnswers}/{catProgress.totalQuestions}問正解
                      </p>
                    </div>
                  </div>
                  <Progress value={accuracy} className="h-2" />
                  {isWeak && (
                    <p className="text-sm text-destructive mt-2">
                      このカテゴリは重点的に復習しましょう
                    </p>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>

        <TabsContent value="questions" className="space-y-4 mt-4">
          {sortedByQuestions.map(category => {
            const catProgress = progress.categories[category.id]
            const accuracy = getAccuracyRate(category.id)
            return (
              <Card key={category.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Badge style={{ backgroundColor: category.color, color: 'white' }}>
                        {category.icon}
                      </Badge>
                      <div>
                        <h3 className="font-medium">{category.nameJa}</h3>
                        <p className="text-sm text-muted-foreground">{category.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{catProgress.totalQuestions}問</p>
                      <p className="text-sm text-muted-foreground">
                        正解率: {accuracy}%
                      </p>
                    </div>
                  </div>
                  <Progress value={accuracy} className="h-2" />
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>進捗リセット</CardTitle>
          <CardDescription>すべての学習記録を削除します</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            onClick={() => {
              if (confirm('すべての進捗データを削除しますか？この操作は取り消せません。')) {
                resetProgress()
              }
            }}
          >
            進捗をリセット
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
