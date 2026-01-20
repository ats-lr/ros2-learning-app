import type { Category } from '@/types'

export const categories: Category[] = [
  {
    id: 'basic-concepts',
    name: 'Basic Concepts',
    nameJa: '基本概念',
    description: 'Nodes, Topics, Services, Actions, Parameters',
    descriptionJa: 'ノード、トピック、サービス、アクション、パラメータ',
    color: '#3b82f6',
    icon: '🔷',
    level: 'beginner'
  },
  {
    id: 'communication',
    name: 'Communication',
    nameJa: '通信',
    description: 'QoS, DDS, Publisher/Subscriber patterns',
    descriptionJa: 'QoS設定、DDS、Pub/Subパターン',
    color: '#10b981',
    icon: '📡',
    level: 'intermediate'
  },
  {
    id: 'client-libraries',
    name: 'Client Libraries',
    nameJa: 'クライアントライブラリ',
    description: 'rclpy, rclcpp, message types',
    descriptionJa: 'rclpy、rclcpp、メッセージ型',
    color: '#f59e0b',
    icon: '📚',
    level: 'beginner'
  },
  {
    id: 'build-system',
    name: 'Build System',
    nameJa: 'ビルドシステム',
    description: 'colcon, ament, package.xml, CMakeLists.txt',
    descriptionJa: 'colcon、ament、パッケージ構成',
    color: '#8b5cf6',
    icon: '🔧',
    level: 'beginner'
  },
  {
    id: 'tools',
    name: 'Tools',
    nameJa: 'ツール',
    description: 'ros2 CLI, RViz, rqt, rosbag2',
    descriptionJa: 'ros2コマンド、RViz、rqt、rosbag2',
    color: '#ef4444',
    icon: '🛠️',
    level: 'beginner'
  },
  {
    id: 'tf2-urdf',
    name: 'TF2 & URDF',
    nameJa: 'TF2とURDF',
    description: 'Coordinate transforms, robot description',
    descriptionJa: '座標変換、ロボット記述',
    color: '#ec4899',
    icon: '🤖',
    level: 'intermediate'
  },
  {
    id: 'navigation',
    name: 'Navigation',
    nameJa: 'ナビゲーション',
    description: 'Nav2, SLAM, path planning',
    descriptionJa: 'Nav2、SLAM、経路計画',
    color: '#06b6d4',
    icon: '🗺️',
    level: 'advanced'
  },
  {
    id: 'advanced',
    name: 'Advanced',
    nameJa: '上級',
    description: 'Lifecycle, Executors, Composition, Security',
    descriptionJa: 'ライフサイクル、エグゼキュータ、コンポジション',
    color: '#84cc16',
    icon: '⚡',
    level: 'advanced'
  }
]

export function getCategoryById(id: string): Category | undefined {
  return categories.find(c => c.id === id)
}

export function getCategoriesByLevel(level: Category['level']): Category[] {
  return categories.filter(c => c.level === level)
}
