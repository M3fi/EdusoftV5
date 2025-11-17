"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, LogOut, Play, Edit, Trophy, Users, Star, Clock, Target, Zap, Filter, Trash2 } from "lucide-react"
import { useAuth } from "../lib/auth-context"
import { predefinedMissions } from "../data/predefined-missions"
import { categories, educationalLevels } from "../data/categories"
import { MissionPlayer } from "./mission-player"
import { MissionEditor } from "./mission-editor"
import { MissionStorage } from "../lib/mission-storage"
import type { Mission } from "../types/mission"
import Image from "next/image"

export function Dashboard() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState("missions")
  const [selectedMission, setSelectedMission] = useState<string | null>(null)
  const [showEditor, setShowEditor] = useState(false)
  const [editingMission, setEditingMission] = useState<Mission | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedLevel, setSelectedLevel] = useState<string>("all")
  const [allMissions, setAllMissions] = useState<Mission[]>([])

  // Cargar misiones al montar el componente
  useEffect(() => {
    loadMissions()
  }, [])

  const loadMissions = () => {
    const userMissions = MissionStorage.getUserMissions()
    setAllMissions([...predefinedMissions, ...userMissions])
  }

  if (selectedMission) {
    const mission = allMissions.find((m) => m.id === selectedMission)
    if (mission) {
      return <MissionPlayer mission={mission} onExit={() => setSelectedMission(null)} />
    }
  }

  if (showEditor) {
    return (
      <MissionEditor
        onExit={() => {
          setShowEditor(false)
          setEditingMission(null)
          loadMissions() // Recargar misiones después de editar
        }}
        existingMission={editingMission || undefined}
      />
    )
  }

  const getXPForNextLevel = (level: number) => level * 250
  const currentLevelXP = (user!.level - 1) * 250
  const nextLevelXP = getXPForNextLevel(user!.level)
  const progressToNextLevel = ((user!.totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100

  // Filtrar misiones por categoría y nivel educativo
  const filteredMissions = allMissions.filter((mission) => {
    const categoryMatch = selectedCategory === "all" || mission.category === selectedCategory
    const levelMatch = selectedLevel === "all" || mission.educationalLevel === selectedLevel
    return categoryMatch && levelMatch
  })

  // Obtener información de categoría
  const getCategoryInfo = (categoryId: string) => {
    return categories.find((cat) => cat.id === categoryId)
  }

  // Obtener información de nivel educativo
  const getLevelInfo = (levelId: string) => {
    return educationalLevels.find((level) => level.id === levelId)
  }

  // Editar una misión existente
  const handleEditMission = (mission: Mission) => {
    setEditingMission(mission)
    setShowEditor(true)
  }

  // Eliminar una misión
  const handleDeleteMission = (missionId: string) => {
    if (confirm("¿Estás seguro de que quieres eliminar esta misión?")) {
      const success = MissionStorage.deleteMission(missionId)
      if (success) {
        loadMissions()
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-blue-600">EduQuest</h1>
            <Badge variant="outline" className="text-sm">
              Nivel {user!.level}
            </Badge>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {user?.avatar ? (
                <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
                  <Image
                    src={user.avatar || "/placeholder.svg"}
                    alt={`Foto de perfil de ${user.username}`}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
              )}
              <div className="text-right">
                <p className="font-medium">{user!.username}</p>
                <p className="text-sm text-gray-500">{user!.totalXP} XP</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" />
              Salir
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* User Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user!.totalXP}</p>
                  <p className="text-sm text-gray-500">Puntos XP</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user!.badges.length}</p>
                  <p className="text-sm text-gray-500">Badges</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user!.level}</p>
                  <p className="text-sm text-gray-500">Nivel</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progreso al Nivel {user!.level + 1}</span>
                  <span>{Math.round(progressToNextLevel)}%</span>
                </div>
                <Progress value={progressToNextLevel} className="h-2" />
                <p className="text-xs text-gray-500">{nextLevelXP - user!.totalXP} XP restantes</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="missions">Misiones</TabsTrigger>
            <TabsTrigger value="create">Crear</TabsTrigger>
            <TabsTrigger value="progress">Progreso</TabsTrigger>
            <TabsTrigger value="social">Social</TabsTrigger>
            <TabsTrigger value="profile">Perfil</TabsTrigger>
          </TabsList>

          <TabsContent value="missions" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Misiones Disponibles</h2>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filtrar por materia" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las materias</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.icon} {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filtrar por nivel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los niveles</SelectItem>
                    {educationalLevels.map((level) => (
                      <SelectItem key={level.id} value={level.id}>
                        {level.name} ({level.ageRange})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Categorías destacadas */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {categories.slice(0, 8).map((category) => (
                <Card
                  key={category.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedCategory === category.id ? "ring-2 ring-blue-500" : ""
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl mb-2">{category.icon}</div>
                    <div className="font-medium text-sm">{category.name}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {filteredMissions.filter((m) => m.category === category.id).length} misiones
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMissions.map((mission) => {
                const categoryInfo = getCategoryInfo(mission.category)
                const levelInfo = getLevelInfo(mission.educationalLevel)
                const isUserMission = mission.createdBy === "current-user"

                return (
                  <Card key={mission.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className={categoryInfo?.color}>
                            {categoryInfo?.icon} {categoryInfo?.name}
                          </Badge>
                          <Badge variant="outline" className={levelInfo?.color}>
                            {levelInfo?.name}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: mission.difficulty }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <CardTitle className="text-lg">{mission.title}</CardTitle>
                      <CardDescription>{mission.description}</CardDescription>
                      {mission.subCategory && (
                        <Badge variant="outline" className="w-fit text-xs">
                          {categoryInfo?.subCategories?.find((sub) => sub.id === mission.subCategory)?.name}
                        </Badge>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {mission.estimatedTime} min
                          </div>
                          <div className="flex items-center gap-1">
                            <Trophy className="w-4 h-4" />
                            {mission.points} pts
                          </div>
                        </div>

                        <div className="flex justify-between text-sm">
                          <span>{mission.completionCount || 0} completadas</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            {mission.averageRating || 4.5}
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button className="flex-1" onClick={() => setSelectedMission(mission.id)}>
                            <Play className="w-4 h-4 mr-2" />
                            Comenzar
                          </Button>

                          {isUserMission && (
                            <>
                              <Button variant="outline" size="icon" onClick={() => handleEditMission(mission)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                className="text-red-600 hover:text-red-700"
                                onClick={() => handleDeleteMission(mission.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {filteredMissions.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center text-gray-500">
                  <div className="text-4xl mb-4">🔍</div>
                  <p>No se encontraron misiones con los filtros seleccionados.</p>
                  <p className="text-sm mt-2">Prueba cambiando los filtros de materia o nivel educativo.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="create" className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Crear Nueva Misión</h2>
              <p className="text-gray-600">Usa nuestro editor visual para crear misiones educativas interactivas</p>
              <Button size="lg" onClick={() => setShowEditor(true)}>
                <Edit className="w-5 h-5 mr-2" />
                Abrir Editor
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <h2 className="text-2xl font-bold">Tu Progreso</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Misiones por Categoría</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {categories.slice(0, 6).map((category) => {
                    const categoryMissions = allMissions.filter((m) => m.category === category.id)
                    const completed = Math.floor(Math.random() * categoryMissions.length)
                    const percentage = categoryMissions.length > 0 ? (completed / categoryMissions.length) * 100 : 0

                    return (
                      <div key={category.id} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="flex items-center gap-2">
                            <span>{category.icon}</span>
                            <span>{category.name}</span>
                          </span>
                          <span>
                            {completed}/{categoryMissions.length}
                          </span>
                        </div>
                        <Progress value={percentage} />
                      </div>
                    )
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Progreso por Nivel Educativo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {educationalLevels.map((level) => {
                    const levelMissions = allMissions.filter((m) => m.educationalLevel === level.id)
                    const completed = Math.floor(Math.random() * levelMissions.length)
                    const percentage = levelMissions.length > 0 ? (completed / levelMissions.length) * 100 : 0

                    return (
                      <div key={level.id} className="space-y-2">
                        <div className="flex justify-between">
                          <span>{level.name}</span>
                          <span>
                            {completed}/{levelMissions.length}
                          </span>
                        </div>
                        <Progress value={percentage} />
                        <div className="text-xs text-gray-500">{level.ageRange}</div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="social" className="space-y-6">
            <h2 className="text-2xl font-bold">Comunidad</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Ranking Global</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "Ana García", level: 12, xp: 3450, position: 1, avatar: null },
                      { name: "Carlos López", level: 11, xp: 3200, position: 2, avatar: null },
                      { name: "María Rodríguez", level: 10, xp: 2890, position: 3, avatar: null },
                      {
                        name: user!.username,
                        level: user!.level,
                        xp: user!.totalXP,
                        position: 15,
                        avatar: user!.avatar,
                      },
                    ].map((entry, index) => (
                      <div
                        key={index}
                        className={`flex items-center gap-3 p-2 rounded ${
                          entry.name === user!.username ? "bg-blue-50" : ""
                        }`}
                      >
                        <span className="w-6 text-center font-bold">#{entry.position}</span>
                        <div className="flex items-center gap-2">
                          {entry.avatar ? (
                            <div className="w-8 h-8 rounded-full overflow-hidden">
                              <Image
                                src={entry.avatar || "/placeholder.svg"}
                                alt={`Avatar de ${entry.name}`}
                                width={32}
                                height={32}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                              <User className="w-4 h-4 text-gray-400" />
                            </div>
                          )}
                          <span>{entry.name}</span>
                        </div>
                        <span className="flex-1"></span>
                        <span className="text-sm text-gray-500">Nivel {entry.level}</span>
                        <span className="text-sm font-medium">{entry.xp} XP</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Equipos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full">
                      <Users className="w-4 h-4 mr-2" />
                      Crear Equipo
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Users className="w-4 h-4 mr-2" />
                      Unirse a Equipo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <h2 className="text-2xl font-bold">Mi Perfil</h2>

            <Card>
              <CardHeader>
                <CardTitle>Información Personal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  {user?.avatar ? (
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-blue-200">
                      <Image
                        src={user.avatar || "/placeholder.svg"}
                        alt={`Foto de perfil de ${user.username}`}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-12 h-12 text-blue-600" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-lg">{user!.username}</h3>
                    <p className="text-gray-500">{user!.email}</p>
                    <Badge>Nivel {user!.level}</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div>
                    <p className="text-sm text-gray-500">Total XP</p>
                    <p className="font-semibold">{user!.totalXP}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Badges</p>
                    <p className="font-semibold">{user!.badges.length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Misiones Completadas</p>
                    <p className="font-semibold">12</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Tiempo Total</p>
                    <p className="font-semibold">8h 45m</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
