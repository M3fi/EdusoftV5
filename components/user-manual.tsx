"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Play, Edit, Trophy, Users, BarChart3, Star, Target, Zap, CheckCircle, ArrowRight } from "lucide-react"

export function UserManual() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-blue-600">Manual de Usuario</h1>
        <h2 className="text-2xl text-gray-700">EduQuest - Plataforma de Misiones Educativas</h2>
        <p className="text-gray-600">
          Guía completa para aprovechar al máximo tu experiencia de aprendizaje gamificado
        </p>
      </div>

      <Tabs defaultValue="getting-started" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="getting-started">Inicio</TabsTrigger>
          <TabsTrigger value="missions">Misiones</TabsTrigger>
          <TabsTrigger value="creating">Crear</TabsTrigger>
          <TabsTrigger value="social">Social</TabsTrigger>
          <TabsTrigger value="progress">Progreso</TabsTrigger>
          <TabsTrigger value="tips">Consejos</TabsTrigger>
        </TabsList>

        <TabsContent value="getting-started" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Primeros Pasos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h3 className="font-semibold">1. Crear tu Cuenta</h3>
                <p>
                  Regístrate con tu email y elige un nombre de usuario único. Tu perfil será tu identidad en la
                  plataforma.
                </p>

                <h3 className="font-semibold">2. Configurar tu Perfil</h3>
                <p>
                  Personaliza tu avatar, establece tus preferencias de aprendizaje y selecciona tu nivel de dificultad
                  inicial.
                </p>

                <h3 className="font-semibold">3. Explorar el Dashboard</h3>
                <p>Familiarízate con las diferentes secciones: Misiones, Crear, Progreso, Social y Perfil.</p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">💡 Consejo Inicial</h4>
                <p className="text-blue-700">
                  Comienza con misiones de dificultad 1-2 para familiarizarte con los diferentes tipos de actividades.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sistema de Gamificación</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">Puntos XP</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Gana experiencia completando misiones. Cada actividad otorga puntos según su dificultad.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-purple-500" />
                    <span className="font-medium">Niveles</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Sube de nivel acumulando XP. Cada nivel desbloquea nuevas funciones y misiones.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">Badges</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Desbloquea insignias especiales por logros específicos y habilidades demostradas.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-blue-500" />
                    <span className="font-medium">Rankings</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Compite con otros usuarios en tablas de clasificación globales y por categoría.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="missions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="w-5 h-5" />
                Cómo Resolver Misiones
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Tipos de Actividades</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Badge variant="outline">Texto</Badge>
                      <div>
                        <p className="font-medium">Bloques de Lectura</p>
                        <p className="text-sm text-gray-600">
                          Contenido educativo para leer y comprender. Haz clic en "Continuar" cuando termines.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Badge variant="outline">Quiz</Badge>
                      <div>
                        <p className="font-medium">Cuestionarios</p>
                        <p className="text-sm text-gray-600">
                          Preguntas de opción múltiple, verdadero/falso o respuesta corta. Lee cuidadosamente antes de
                          responder.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Badge variant="outline">Memoria</Badge>
                      <div>
                        <p className="font-medium">Juegos de Memoria</p>
                        <p className="text-sm text-gray-600">
                          Encuentra las parejas haciendo clic en las cartas. Menos intentos = más puntos.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Badge variant="outline">Arrastrar</Badge>
                      <div>
                        <p className="font-medium">Arrastrar y Soltar</p>
                        <p className="text-sm text-gray-600">
                          Arrastra elementos a sus posiciones correctas. Útil para ordenar, clasificar y relacionar
                          conceptos.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">✅ Estrategias de Éxito</h4>
                  <ul className="text-green-700 space-y-1 text-sm">
                    <li>• Lee todas las instrucciones antes de comenzar</li>
                    <li>• Tómate tu tiempo en las preguntas difíciles</li>
                    <li>• Usa las pistas cuando estés atascado</li>
                    <li>• Revisa tus respuestas antes de enviar</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Navegación en Misiones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">1</span>
                  </div>
                  <p>Usa los botones "Anterior" y "Siguiente" para navegar entre actividades</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">2</span>
                  </div>
                  <p>Los puntos de progreso muestran tu avance: gris (pendiente), azul (actual), verde (completado)</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">3</span>
                  </div>
                  <p>El temporizador y contador de puntos están siempre visibles en la parte superior</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">4</span>
                  </div>
                  <p>Puedes salir en cualquier momento - tu progreso se guarda automáticamente</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="creating" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Edit className="w-5 h-5" />
                Crear tus Propias Misiones
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Pasos para Crear una Misión</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">1. Configuración Básica</p>
                        <p className="text-sm text-gray-600">
                          Define título, descripción, categoría y nivel de dificultad
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">2. Agregar Bloques</p>
                        <p className="text-sm text-gray-600">
                          Usa el panel izquierdo para añadir diferentes tipos de actividades
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">3. Configurar Contenido</p>
                        <p className="text-sm text-gray-600">Personaliza cada bloque con tu contenido educativo</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium">4. Probar y Publicar</p>
                        <p className="text-sm text-gray-600">Revisa tu misión en la vista previa antes de publicarla</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-2">🎨 Consejos de Diseño</h4>
                  <ul className="text-purple-700 space-y-1 text-sm">
                    <li>• Comienza con contenido simple y ve añadiendo complejidad</li>
                    <li>• Alterna entre diferentes tipos de actividades</li>
                    <li>• Incluye explicaciones claras en cada bloque</li>
                    <li>• Ajusta los puntos según la dificultad de cada actividad</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Funciones Sociales
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Rankings y Competición</h3>
                  <p className="text-gray-600 mb-3">
                    Compite con otros usuarios en diferentes categorías y períodos de tiempo.
                  </p>
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <p className="text-yellow-800 text-sm">
                      <strong>Tip:</strong> Los rankings se actualizan en tiempo real. ¡Completa más misiones para subir
                      posiciones!
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Equipos y Colaboración</h3>
                  <p className="text-gray-600 mb-3">
                    Únete a equipos o crea el tuyo propio para colaborar en misiones grupales.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">Crear equipo: Define nombre, descripción y configuración</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">
                        Unirse a equipo: Busca equipos públicos o usa código de invitación
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">Misiones grupales: Colabora en tiempo real con tu equipo</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progress" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Seguimiento de Progreso
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Dashboard Personal</h3>
                  <p className="text-gray-600 mb-3">
                    Tu dashboard muestra estadísticas detalladas de tu progreso de aprendizaje.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-medium">Métricas Principales</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Total de XP acumulados</li>
                        <li>• Nivel actual y progreso al siguiente</li>
                        <li>• Número de badges desbloqueados</li>
                        <li>• Misiones completadas por categoría</li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-medium">Análisis Temporal</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Actividad diaria/semanal</li>
                        <li>• Tiempo total de estudio</li>
                        <li>• Racha de días consecutivos</li>
                        <li>• Tendencias de rendimiento</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">📊 Interpretando tus Estadísticas</h4>
                  <ul className="text-blue-700 space-y-1 text-sm">
                    <li>
                      • <strong>Puntuación promedio:</strong> Indica tu nivel de comprensión general
                    </li>
                    <li>
                      • <strong>Tiempo por misión:</strong> Muestra tu eficiencia de aprendizaje
                    </li>
                    <li>
                      • <strong>Categorías favoritas:</strong> Revela tus áreas de mayor interés
                    </li>
                    <li>
                      • <strong>Progreso semanal:</strong> Ayuda a mantener constancia en el estudio
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tips" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Consejos y Mejores Prácticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-3 text-green-600">🎯 Para Maximizar tu Aprendizaje</h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <p className="text-sm">Establece una rutina diaria de 15-30 minutos de estudio</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <p className="text-sm">
                        Completa misiones de diferentes categorías para un aprendizaje balanceado
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <p className="text-sm">Revisa las explicaciones de las respuestas incorrectas</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <p className="text-sm">Repite misiones difíciles para reforzar conceptos</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-blue-600">🚀 Para Ganar Más Puntos</h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <p className="text-sm">Completa misiones rápidamente para obtener bonus de velocidad</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <p className="text-sm">Mantén una alta precisión en tus respuestas</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <p className="text-sm">Participa en misiones colaborativas con tu equipo</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <p className="text-sm">Completa misiones de mayor dificultad cuando te sientas preparado</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-purple-600">🏆 Para Desbloquear Badges</h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      <p className="text-sm">
                        <strong>Explorador:</strong> Completa 10 misiones de cualquier categoría
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      <p className="text-sm">
                        <strong>Precisión:</strong> Mantén 95% de aciertos en quizzes
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      <p className="text-sm">
                        <strong>Velocista:</strong> Completa misiones en tiempo récord
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      <p className="text-sm">
                        <strong>Colaborador:</strong> Participa en 5 equipos diferentes
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">•</span>
                      <p className="text-sm">
                        <strong>Mentor:</strong> Crea 5 misiones que sean populares entre otros usuarios
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">⚠️ Problemas Comunes y Soluciones</h4>
                  <div className="space-y-2 text-orange-700 text-sm">
                    <div>
                      <strong>Problema:</strong> No puedo avanzar en una misión
                      <br />
                      <strong>Solución:</strong> Verifica que hayas completado todas las actividades obligatorias
                      (marcadas con estrella)
                    </div>
                    <div>
                      <strong>Problema:</strong> Mi progreso no se guarda
                      <br />
                      <strong>Solución:</strong> Asegúrate de tener conexión a internet estable
                    </div>
                    <div>
                      <strong>Problema:</strong> No entiendo una pregunta
                      <br />
                      <strong>Solución:</strong> Usa el botón de pista o revisa el contenido anterior
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Atajos de Teclado</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Navegación</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Siguiente actividad</span>
                      <Badge variant="outline">→</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Actividad anterior</span>
                      <Badge variant="outline">←</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Salir de misión</span>
                      <Badge variant="outline">Esc</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Interacción</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Enviar respuesta</span>
                      <Badge variant="outline">Enter</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Mostrar pista</span>
                      <Badge variant="outline">H</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Repetir actividad</span>
                      <Badge variant="outline">R</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">¿Necesitas Ayuda Adicional?</h3>
          <p className="text-gray-600 mb-4">
            Si tienes preguntas específicas o encuentras algún problema, no dudes en contactarnos.
          </p>
          <div className="flex justify-center gap-4">
            <Badge variant="outline" className="px-4 py-2">
              📧 soporte@eduquest.com
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              💬 Chat en vivo disponible 24/7
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
