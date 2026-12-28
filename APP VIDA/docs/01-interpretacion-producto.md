# 1. Interpretación del producto

## Qué es

Un **sistema operativo personal**: una única aplicación móvil que conoce los horarios, entrenamientos, comidas, objetivos y hábitos de Paula, y que responde cada día a una pregunta:

> ¿Qué tengo que hacer hoy y cómo puedo organizarme de la mejor manera?

No es una app de gimnasio, ni una agenda, ni un contador de calorías. El valor está en la **conexión entre módulos**: mover un entrenamiento reordena las comidas; elegir el menú genera la lista de la compra y el plan de cocina; el plan de cocina ocupa huecos libres de la agenda; lo que se registra alimenta las estadísticas y las recomendaciones.

## Para quién

Una sola usuaria, Paula: estudiante y trabajadora, con horarios variables, cinco años de experiencia entrenando, y la intención de usar la app durante muchos años.

Consecuencias de diseño:

- No hay funciones sociales, ni administración, ni multiusuario real. Aun así el modelo lleva `user_id` y seguridad por fila: cuesta muy poco y protege los datos.
- La app puede ser muy opinada y estar precargada con su rutina, sus recetas y sus preferencias.
- La durabilidad de los datos pesa más que cualquier funcionalidad.

## Los tres pilares

1. **Organizar** — agenda, tareas, hábitos, replanificación del día.
2. **Entrenar** — rutinas, registro rápido, progresión, calistenia, cardio, flexibilidad, historial permanente.
3. **Alimentarse** — recetario, menú semanal, compra, despensa, cocina, registro y evaluación nutricional.

Sobre ellos, dos capas transversales: **inteligencia** (replanificador, recomendaciones, asistente) y **memoria** (historial, estadísticas, resúmenes).

## Principios de producto

| Principio | Qué implica |
|-----------|-------------|
| Los datos son de Paula y para siempre | Offline-first, sincronización, exportación completa, copias de seguridad |
| Planificado ≠ realizado | Dos registros distintos; las estadísticas salen solo de lo realizado |
| El historial no se reescribe | Rutinas y recetas versionadas; las sesiones guardan una instantánea |
| Proponer, no imponer | Todo cambio importante es una propuesta con vista previa y confirmación |
| Explicable | Cada recomendación dice por qué y con qué datos |
| No inventar | Lo desconocido se muestra como desconocido; las estimaciones se etiquetan |
| Sin culpa | Ni compensaciones, ni rachas compulsivas, ni alimentos prohibidos |
| Ahorrar tiempo | Si organizarse con la app cuesta más de lo que ahorra, la app ha fallado |
| Determinista para calcular, IA para interpretar | Los números nunca salen de un modelo de lenguaje |

## Qué queda fuera (por ahora)

- Versión web o de escritorio.
- Funciones sociales o compartidas (salvo exportar/compartir la lista de la compra).
- Finanzas personales (mencionado como módulo futuro).
- Diagnóstico o consejo médico o dietético clínico.
- Reconocimiento de alimentos por foto y lector de códigos de barras (posibles más adelante; no solicitados).

## Requisitos ambiguos o contradictorios detectados

Cada punto incluye la interpretación que propongo. Los que necesitan respuesta de Paula están también en [decisiones pendientes](14-decisiones-pendientes.md).

### Sobre el alcance y el orden

1. **El dashboard «Mi día» está en la Fase 1, pero la agenda está en la Fase 5.** El dashboard no tiene sentido sin eventos. *Propuesta:* adelantar una agenda mínima (eventos del día, recurrencia semanal) y dejar para más tarde las vistas mes/año, dependencias y calendarios externos. Ver [roadmap](10-roadmap.md).
2. **«Aplicación móvil real» sin indicar plataforma.** No sé si el teléfono es iPhone o Android. Cambia costes, distribución e integración de salud. Es la decisión más importante.
3. **Notificaciones «locales y push».** Para una sola usuaria, casi todo se resuelve con notificaciones locales programadas en el teléfono, que además funcionan sin conexión. Las push solo aportan si el servidor tiene que avisar de algo que el teléfono no sabe. *Propuesta:* solo locales hasta que aparezca un caso real.
4. **Integración con Google Calendar.** Hay dos caminos: leer los calendarios ya configurados en el teléfono (sencillo, incluye Google, iCloud y Outlook) o conectar con la API de Google (verificación de Google, tokens, servidor). *Propuesta:* empezar por el primero, en modo lectura.
5. **Importación desde Excel.** Requiere una librería adicional. *Propuesta:* CSV, JSON, texto y entrada manual primero; Excel se exporta a CSV en un paso. Añadir `.xlsx` nativo solo si resulta incómodo.

### Sobre el entrenamiento

6. **Faltan RIR objetivo y descansos** en la rutina. La app debe mostrarlos. *Propuesta:* valores por defecto editables (RIR 1-3; 2-3 min en básicos, 60-90 s en accesorios), marcados como propuesta y no como dato de Paula.
7. **«No comparar máquinas diferentes».** Implica que el ejercicio se asocia a un equipo concreto (p. ej. «Hip thrust — Hammer»). Si Paula cambia de gimnasio o de máquina, será otro ejercicio enlazado como variante, con sus propios récords.
8. **«No me gustan las sentadillas convencionales»** convive con búlgaras, prensa y zancadas. *Interpretación:* se excluye la sentadilla con barra como ejercicio y como alternativa sugerida; el resto de patrones de rodilla son válidos.
9. **Días de la semana.** Hay cinco sesiones pero no días fijos, y los horarios cambian. *Interpretación:* la rutina es una secuencia sin día asignado; cada semana se coloca en la agenda según disponibilidad.
10. **Fondos:** marca inicial 0 sin asistencia. La progresión debe medir la asistencia (tipo de goma o kilos de la máquina) como variable que *baja*, no solo peso que sube.
11. **Dominadas explosivas 3 × 3 y transición de muscle-up:** son trabajo de técnica/potencia; la doble progresión por carga no aplica. *Propuesta:* tipo de progresión por ejercicio (carga, repeticiones, asistencia, tiempo, calidad/técnica).

### Sobre la nutrición

12. **Legumbres permitidas.** «Garbanzos combinados con lentejas» y «legumbres distintas de las indicadas» excluidas. *Interpretación:* lentejas, lentejas rojas y garbanzos (estos solo acompañando a lentejas). Pendiente de confirmar si los garbanzos solos valen.
13. **Las referencias de energía y macros no están verificadas** (lo indica la propia Paula). La suma real de las recetas iniciales puede no coincidir con 2.000-2.200 kcal. *Propuesta:* cuando haya datos de composición, mostrar la comparación; no reescalar recetas en silencio.
14. **«Cereales integrales sin avena»**: hace falta un producto concreto para poder estimar nutrientes.
15. **Micronutrientes.** La lista incluye yodo y vitaminas D y K, que están mal cubiertos en las bases de datos de composición. Aparecerán a menudo como «dato insuficiente»; es el comportamiento correcto, no un fallo.
16. **«No inventar valores exactos» frente a «calorías y macros estimados por receta».** *Interpretación:* los valores se calculan sumando ingredientes desde una base de datos con fuente, se muestran como estimación y con el porcentaje de ingredientes cubiertos.
17. **Recetas con datos incompletos.** Varias cenas y todas las guarniciones y salsas solo tienen nombre. Completarlas exige redactar cantidades y pasos. *Propuesta:* se redactan como borradores marcados «propuesta — pendiente de revisar por Paula» hasta que los valide.
18. **Fotografías** de recetas y ejercicios, y vídeos demostrativos: no hay fuente definida y no se pueden copiar de internet sin licencia. Ver decisiones pendientes.

### Sobre la inteligencia

19. **Asistente y offline.** El asistente necesita conexión. Todo lo demás (incluida la replanificación determinista) debe funcionar sin red.
20. **«Confirmación antes de enviar información personal a proveedores de IA».** *Propuesta:* consentimiento explícito al activar el asistente, con interruptores por categoría de datos (el ciclo menstrual y las notas de bienestar excluidos por defecto), en vez de una confirmación en cada mensaje.
21. **Replanificador: ¿reglas o IA?** *Interpretación:* el replanificador es determinista (restricciones y reglas explicables); la IA solo traduce «hoy entreno a las seis» a una petición estructurada y redacta la explicación.

### Sobre la privacidad

22. **Fotos de progreso y ciclo menstrual.** Datos especialmente sensibles. *Propuesta:* desactivados por defecto; al activarlos, Paula elige si se sincronizan con la nube o se quedan solo en el teléfono (asumiendo entonces que dependen de la copia de seguridad local).

### Sobre el repositorio

23. **La carpeta se llama `APP VIDA` (con espacio).** Las rutas con espacios provocan fallos conocidos en herramientas de compilación de React Native (scripts de Xcode y Gradle). *Recomendación:* renombrarla a `app-vida` antes de empezar la Fase 1. Además, este repositorio contiene otro proyecto sin relación (`NAVIDAD THC`); un repositorio propio simplificaría CI/CD y permisos.
