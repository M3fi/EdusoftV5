export interface User {
  id: string
  email: string
  username: string
  avatar?: string | null
  level: number
  totalXP: number
  badges: Badge[]
  role: "student" | "educator" | "admin"
  preferences: UserPreferences
  createdAt: Date
}

export interface UserPreferences {
  theme: "light" | "dark"
  language: string
  notifications: boolean
  soundEffects: boolean
  difficulty: "easy" | "medium" | "hard"
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  rarity: "common" | "rare" | "epic" | "legendary"
  unlockedAt: Date
}

export interface Mission {
  id: string
  title: string
  description: string
  category: "science" | "history" | "languages" | "math" | "geography" | "literature" | "art" | "civics" | "general"
  subCategory?: string
  difficulty: 1 | 2 | 3 | 4 | 5
  educationalLevel: "primaria-inicial" | "primaria-media" | "primaria-superior" | "secundaria" | "bachillerato"
  estimatedTime: number // en minutos
  totalPoints: number
  blocks: MissionBlock[]
  creatorId: string
  isPublished: boolean
  tags: string[]
  completionCount: number
  averageRating: number
  createdAt: Date
  updatedAt: Date
}

export interface MissionBlock {
  id: string
  type:
    | "text"
    | "quiz"
    | "puzzle"
    | "map"
    | "video"
    | "memory"
    | "drag-drop"
    | "platform-game"
    | "lab-simulator"
    | "rhythm-game"
    | "word-builder"
    | "ecosystem-sim"
    | "animated-story"
  position: { x: number; y: number }
  config: BlockConfig
  connections: string[]
  isRequired: boolean
}

export interface BlockConfig {
  title: string
  description?: string
  points: number
  timeLimit?: number
}

export interface QuizBlockConfig extends BlockConfig {
  questions: Question[]
  passingScore: number
  showCorrectAnswers: boolean
}

export interface Question {
  id: string
  text: string
  type: "multiple_choice" | "true_false" | "short_answer" | "matching"
  options?: string[]
  correctAnswer: string | number | string[]
  explanation?: string
  points: number
  image?: string
}

export interface PuzzleBlockConfig extends BlockConfig {
  image: string
  pieces: number
  difficulty: "easy" | "medium" | "hard"
}

export interface MemoryBlockConfig extends BlockConfig {
  cards: MemoryCard[]
  gridSize: number
}

export interface MemoryCard {
  id: string
  content: string
  type: "text" | "image"
  matchId: string
}

export interface DragDropBlockConfig extends BlockConfig {
  items: DragDropItem[]
  targets: DragDropTarget[]
}

export interface DragDropItem {
  id: string
  content: string
  type: "text" | "image"
  correctTargetId: string
  image?: string
}

export interface DragDropTarget {
  id: string
  label: string
  acceptsMultiple: boolean
  image?: string
}

// Nuevos tipos de bloques interactivos
export interface PlatformGameConfig extends BlockConfig {
  levels: PlatformLevel[]
  character: GameCharacter
  objective: string
}

export interface PlatformLevel {
  id: string
  platforms: Platform[]
  collectibles: Collectible[]
  obstacles: Obstacle[]
  goal: { x: number; y: number }
}

export interface Platform {
  x: number
  y: number
  width: number
  height: number
  type: "normal" | "moving" | "disappearing"
}

export interface Collectible {
  id: string
  x: number
  y: number
  type: "coin" | "gem" | "number" | "letter"
  value: string | number
  collected: boolean
}

export interface Obstacle {
  x: number
  y: number
  type: "spike" | "enemy" | "fire"
  damage: number
}

export interface GameCharacter {
  name: string
  sprite: string
  speed: number
  jumpHeight: number
}

export interface LabSimulatorConfig extends BlockConfig {
  experiments: Experiment[]
  equipment: LabEquipment[]
  chemicals: Chemical[]
}

export interface Experiment {
  id: string
  name: string
  steps: ExperimentStep[]
  expectedResult: string
  safetyNotes: string[]
}

export interface ExperimentStep {
  id: string
  instruction: string
  action: "mix" | "heat" | "cool" | "measure" | "observe"
  parameters?: Record<string, any>
}

export interface LabEquipment {
  id: string
  name: string
  type: "beaker" | "burner" | "thermometer" | "scale"
  capacity?: number
  temperature?: number
}

export interface Chemical {
  id: string
  name: string
  formula: string
  color: string
  state: "solid" | "liquid" | "gas"
  dangerous: boolean
}

export interface RhythmGameConfig extends BlockConfig {
  song: Song
  notes: RhythmNote[]
  tempo: number
}

export interface Song {
  title: string
  artist: string
  duration: number
  audioUrl?: string
}

export interface RhythmNote {
  time: number
  lane: number
  type: "normal" | "long" | "special"
  value?: string
}

export interface WordBuilderConfig extends BlockConfig {
  targetWords: TargetWord[]
  letterPool: string[]
  theme: string
  animated: boolean
}

export interface TargetWord {
  word: string
  definition: string
  image?: string
  difficulty: number
}

export interface EcosystemSimConfig extends BlockConfig {
  environment: Environment
  species: Species[]
  interactions: Interaction[]
  timeScale: number
}

export interface Environment {
  type: "forest" | "ocean" | "desert" | "arctic"
  temperature: number
  humidity: number
  resources: Resource[]
}

export interface Species {
  id: string
  name: string
  type: "producer" | "primary_consumer" | "secondary_consumer" | "decomposer"
  population: number
  sprite: string
  needs: string[]
}

export interface Resource {
  type: "water" | "sunlight" | "nutrients"
  amount: number
}

export interface Interaction {
  predator: string
  prey: string
  efficiency: number
}

export interface AnimatedStoryConfig extends BlockConfig {
  scenes: StoryScene[]
  characters: StoryCharacter[]
  choices: StoryChoice[]
}

export interface StoryScene {
  id: string
  background: string
  text: string
  characters: string[]
  animations: Animation[]
  duration: number
}

export interface StoryCharacter {
  id: string
  name: string
  sprite: string
  emotions: Record<string, string>
}

export interface StoryChoice {
  id: string
  text: string
  consequence: string
  nextScene: string
}

export interface Animation {
  target: string
  type: "fadeIn" | "slideIn" | "bounce" | "rotate" | "scale"
  duration: number
  delay: number
}

export interface UserProgress {
  userId: string
  missionId: string
  currentBlockId?: string
  completedBlocks: string[]
  score: number
  timeSpent: number
  attempts: number
  isCompleted: boolean
  completedAt?: Date
  answers: Record<string, any>
}

export interface Team {
  id: string
  name: string
  description: string
  members: TeamMember[]
  createdBy: string
  isPublic: boolean
  totalScore: number
  createdAt: Date
}

export interface TeamMember {
  userId: string
  role: "leader" | "member"
  joinedAt: Date
}

export interface Leaderboard {
  period: "daily" | "weekly" | "monthly" | "all_time"
  category?: string
  entries: LeaderboardEntry[]
  lastUpdated: Date
}

export interface LeaderboardEntry {
  userId: string
  username: string
  avatar?: string
  score: number
  level: number
  position: number
}

// Nuevos tipos para categorización
export interface CategoryInfo {
  id: string
  name: string
  description: string
  icon: string
  color: string
  subCategories?: SubCategory[]
}

export interface SubCategory {
  id: string
  name: string
  description: string
}

export interface EducationalLevelInfo {
  id: string
  name: string
  description: string
  ageRange: string
  difficultyRange: [number, number]
  color: string
}
