export interface MissionBlock {
  id: string
  type: "text" | "quiz" | "puzzle" | "map" | "video"
  position: { x: number; y: number }
  config: BlockConfig
  connections: string[]
}

export interface BlockConfig {
  title: string
  description?: string
  points: number
  required: boolean
}

export interface TextBlockConfig extends BlockConfig {
  content: string
  fontSize: "small" | "medium" | "large"
}

export interface QuizBlockConfig extends BlockConfig {
  questions: Question[]
  timeLimit?: number
  passingScore: number
}

export interface Question {
  id: string
  text: string
  type: "multiple_choice" | "true_false" | "short_answer"
  options?: string[]
  correctAnswer: string | number
  explanation?: string
}

export interface PuzzleBlockConfig extends BlockConfig {
  image: string
  pieces: number
  difficulty: "easy" | "medium" | "hard"
}

export interface MapBlockConfig extends BlockConfig {
  center: [number, number]
  zoom: number
  markers: MapMarker[]
  interactionType: "click" | "drag" | "route"
}

export interface MapMarker {
  id: string
  position: [number, number]
  title: string
  description: string
  isTarget: boolean
}

export interface Mission {
  id: string
  title: string
  description: string
  blocks: MissionBlock[]
  creatorId: string
  difficulty: 1 | 2 | 3 | 4 | 5
  category: string
  tags: string[]
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
}
