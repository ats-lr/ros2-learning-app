export type CategoryId =
  | 'basic-concepts'
  | 'communication'
  | 'client-libraries'
  | 'build-system'
  | 'tools'
  | 'tf2-urdf'
  | 'navigation'
  | 'advanced'

export interface Category {
  id: CategoryId
  name: string
  nameJa: string
  description: string
  descriptionJa: string
  color: string
  icon: string
  level: 'beginner' | 'intermediate' | 'advanced'
}
