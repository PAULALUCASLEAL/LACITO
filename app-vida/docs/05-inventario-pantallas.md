# 5. Inventario de pantallas

La columna **Fase** indica cuándo se construye (según el [roadmap](10-roadmap.md)). Los nombres son descriptivos; la disposición visual se decide con la estética.

## Navegación principal

Cinco pestañas, pensadas para el pulgar:

| Pestaña | Contenido |
|---------|-----------|
| **Hoy** | Mi día |
| **Agenda** | Día / semana / mes / año |
| **Entreno** | Rutinas, historial, calistenia, cardio, flexibilidad |
| **Comida** | Menú, recetario, compra, despensa, cocina, registro |
| **Mi vida** | Mi libretita, objetivos, hábitos y bienestar, ahorros y gastos, wishlist, revisión, asistente, ajustes (ver `16-sistema-de-diseno.md`; la pestaña «Comida» pasa a llamarse «Comidas») |

Acción rápida global (botón siempre accesible): *registrar comida · empezar entrenamiento · añadir evento · cambiar el plan de hoy · hablar con el asistente*.

Dos modos a pantalla completa, sin pestañas y con la pantalla activa: **modo entrenamiento** y **modo cocina**.

## Acceso y configuración inicial

| Pantalla | Función | Fase |
|----------|---------|------|
| Bienvenida / inicio de sesión | Autenticación | 1 |
| Recuperar acceso | Restablecer credenciales | 1 |
| Configuración inicial | Perfil, objetivos de pasos, preferencias; carga de datos iniciales | 1 |
| Restaurar datos | Descarga tras cambiar de teléfono, con progreso | 1 |

## 1 · Mi día

| Pantalla | Función | Fase |
|----------|---------|------|
| Mi día | Fecha, próximo evento, línea de tiempo (clases, trabajo, tareas, entreno, comidas), pasos, hábitos, preparaciones pendientes, tiempo libre, resumen nutricional, recuperación | 1 (básica) → 5 (completa) |
| Cambiar el plan | Atajos: «entreno a otra hora», «no puedo entrenar», «solo tengo X min», «como fuera», «no tengo tiempo de cocinar», «clase extra», «estoy cansada», «me falta un ingrediente» | 8 |
| Vista previa de cambios | Antes → después, con motivo de cada cambio; aceptar todo, parte o nada | 8 |
| Organizar mañana | Repaso nocturno: qué dejar preparado | 8 |

## 2 · Agenda

| Pantalla | Función | Fase |
|----------|---------|------|
| Día | Línea de tiempo editable; arrastrar para mover | 1 (mínima) → 5 |
| Semana | Rejilla semanal | 5 |
| Mes | Calendario mensual con indicadores por categoría | 5 |
| Año | Vista anual compacta | 5 |
| Crear / editar evento | Título, categoría, inicio, fin, ubicación, desplazamiento, prioridad, recurrencia, recordatorios, notas, estado, flexibilidad, dependencias | 1 (campos básicos) → 5 |
| Horarios recurrentes | Plantillas de clases y trabajo por periodo (cuatrimestre, turnos) | 5 |
| Conflictos | Solapamientos detectados y alternativas | 5 |
| Tareas | Lista de tareas con fecha y prioridad | 5 |
| Calendarios externos | Permisos y selección de calendarios a mostrar | 10 |

## 3 · Entrenamientos

| Pantalla | Función | Fase |
|----------|---------|------|
| Inicio de entreno | Sesión prevista hoy, última sesión, empezar | 2 |
| Rutinas | Lista de plantillas y versiones | 2 |
| Editor de rutina | Ejercicios, series, rangos, RIR, descansos, orden | 2 |
| Versión abreviada | Elegir minutos disponibles y revisar qué se mantiene | 2 |
| **Modo entrenamiento** | Ejercicio actual, serie a serie, último peso/reps, récord, temporizador de descanso, tiempo total | 2 |
| Registro de serie | Peso, reps, RIR; opcionales: RPE, asistencia, goma, duración, calentamiento, notas | 2 |
| Acciones en sesión | Reordenar, sustituir, añadir, eliminar, añadir serie, pausar, guardar incompleto | 2 |
| Ficha de ejercicio | Imagen, vídeo opcional, músculos, técnica, errores, alternativas, historial y gráfica | 2 |
| Biblioteca de ejercicios | Buscar, crear, editar; equipo y tipo de carga | 2 |
| Resumen de sesión | Duración, volumen, récords, sensaciones, notas | 2 |
| Sugerencias de progresión | Propuesta por ejercicio con motivo; aceptar, editar, ignorar | 2 |

## 4 · Historial deportivo

| Pantalla | Función | Fase |
|----------|---------|------|
| Calendario mensual | Marca por tipo cada día (glúteo, pierna, superior, calistenia, natación, bici, movilidad, descanso, varias) | 2 |
| Detalle de día | Todo lo registrado ese día | 2 |
| **Año deportivo** | Mapa de calor anual (ver abajo) | 2 (básico) → 9 |
| Detalle de sesión histórica | Datos originales, inmutables salvo corrección explícita | 2 |
| Récords personales | Por ejercicio y tipo | 2 |
| Importar historial | CSV, JSON, texto semanal, manual; vista previa y validación | 2 |
| Semanas agregadas | Registros «semana X: N entrenamientos» sin fechas exactas | 2 |
| Estadísticas históricas | Totales, por año/mes/semana, medias, distribución, comparativas | 9 |

### Año deportivo (referencia aportada por Paula)

Paula ha enviado un ejemplo visual que se toma como referencia funcional:

- Rejilla tipo contribuciones: **columnas = semanas, filas = días de la semana**, con los meses como cabecera.
- Cada celda se colorea **por tipo de entrenamiento**, no por intensidad: Pierna, Glúteo, Superior, Cardio, Descanso. La leyenda aparece debajo.
- Bajo la rejilla, tres cifras del año: **Entrenamientos**, **Media semanal**, **Récords**.
- Selector de año; al pulsar una celda se abre el detalle del día.

Notas de diseño derivadas:

- Los días con varias actividades necesitan una representación propia (celda dividida o marca), a definir con la estética.
- Los tipos de la leyenda son categorías de visualización configurables: el Día 1 (glúteo y femoral) se muestra como *Glúteo*, el Día 3 como *Pierna*, natación y bicicleta como *Cardio*. Movilidad y calistenia pueden añadirse como categorías opcionales.
- Las semanas importadas solo como total (sin días) no pueden pintarse en celdas concretas: se muestran como una banda semanal con el número, sin inventar fechas.
- El descanso se pinta en tono neutro, nunca como fallo.
- Los colores concretos del ejemplo no se dan por definitivos hasta cerrar la estética.

## 5 · Calistenia

| Pantalla | Función | Fase |
|----------|---------|------|
| Árboles de habilidades | Muscle-up, flexiones, fondos, futuras | 6 |
| Árbol | Nodos con estado: conseguido, en curso, pendiente | 6 |
| Detalle de hito | Nivel, objetivo, progresiones, ejercicios, instrucciones, marcas, historial, fecha de consecución, siguiente paso | 6 |
| Crear habilidad personalizada | Hitos propios | 6 |

## 6 · Objetivos

| Pantalla | Función | Fase |
|----------|---------|------|
| Objetivos | Por ámbito y horizonte (día, semana, mes, año) | 6 |
| Detalle | Progreso, subobjetivos, historial de mediciones, notas | 6 |
| Crear / editar | Todos los campos; vínculo opcional a un ejercicio o métrica para medición automática | 6 |

## 7 · Nutrición

| Pantalla | Función | Fase |
|----------|---------|------|
| Registro del día | Planificado frente a realizado, por comida | 3 |
| Registro rápido | «Lo he comido tal cual», raciones, texto libre («una manzana, dos kiwis…») con cantidades corregibles | 3 (manual) → 8 (texto libre) |
| Añadir alimento | Buscar, ración o gramos, medidas caseras | 3 |
| Comida fuera | Registro aproximado | 3 |
| Resumen del día | Macros, energía, cobertura de datos, sugerencias concretas | 3 → 8 |
| Resumen semanal | Tendencias, variedad, frecuencias, datos insuficientes, ideas para el próximo menú | 8 |
| Preentrenamiento | Preguntas rápidas y opciones con motivo | 8 |
| Referencias nutricionales | Rangos editables | 3 |

## 8 · Menú semanal

| Pantalla | Función | Fase |
|----------|---------|------|
| Semana | Lunes a domingo × franjas (desayuno, media mañana, comida, merienda, preentreno, cena, fruta, postre) | 4 |
| Selector de receta | Filtros: tipo, tiempos, ingredientes disponibles, proteína, congelable, rápida, para llevar, etc. | 4 |
| Detalle de franja | Raciones, bloquear, marcar como sobra, comida fuera | 4 |
| Generar propuesta | Automática, respetando bloqueos y horarios | 4 (reglas) → 8 |
| Semanas guardadas | Duplicar, favoritas | 4 |
| Equilibrio semanal | Resumen nutricional y de variedad del plan | 4 |

## 9 · Recetario

| Pantalla | Función | Fase |
|----------|---------|------|
| Recetario | Categorías, búsqueda, favoritas | 3 |
| Receta | Todos los campos; ajuste de raciones; nutrientes estimados con cobertura | 3 |
| Editor de receta | Crear, editar (genera nueva versión), mis modificaciones, valoración | 3 |
| Alimentos | Base de alimentos con fuente de datos | 3 |

## 10 · Lista de la compra y despensa

| Pantalla | Función | Fase |
|----------|---------|------|
| Lista de la compra | Por categorías; necesario / a comprar / en casa; marcar comprado; añadir manual | 4 |
| Compartir / exportar | Texto, PDF o enlace del sistema | 4 |
| Despensa | Por ubicación; caducidades; alta rápida | 4 |
| Qué puedo cocinar | Recetas según lo disponible | 4 |

## 11 · Cocina y meal prep

| Pantalla | Función | Fase |
|----------|---------|------|
| Plan de cocina | Sesiones propuestas, tareas, tiempo activo y pasivo | 5 |
| Tareas previas | Descongelar, dejar cortado, preparar táper | 5 |
| **Modo cocina** | Paso a paso, ingredientes escalados, varios temporizadores, temperatura, sustituciones | 5 |
| Fin de cocina | Raciones obtenidas, dónde se guardan, fecha límite orientativa | 5 |

## 12–14 · Cardio, flexibilidad, recuperación

| Pantalla | Función | Fase |
|----------|---------|------|
| Natación | Registrar sesión y bloques; historial; récords | 7 |
| Bicicleta | Registrar sesión; historial | 7 |
| Pasos | Entrada manual, medias, tendencia | 1 (manual) → 10 (automático) |
| Rutina de flexibilidad | Guiada con temporizador | 6 |
| Mediciones de flexibilidad | Distancia dedos-suelo, movilidad activa, fotos privadas opcionales | 6 |
| Registro de recuperación | Sueño, energía, estrés, fatiga, agujetas, molestias, motivación | 7 |
| Ciclo (opcional) | Solo si se activa | 7 |

## 15–18 · Hábitos, estadísticas, asistente, ajustes

| Pantalla | Función | Fase |
|----------|---------|------|
| Hábitos | Lista, marcar, crear/editar con frecuencia y recordatorio | 6 |
| Estadísticas | Deportivas y personales, gráficas | 9 |
| Resumen mensual / anual | Tipo «Wrapped», solo con datos reales | 9 |
| Logros | Lista con fecha | 9 |
| Asistente | Conversación, propuestas con confirmación, historial de acciones | 8 |
| Ajustes · Perfil | Datos físicos y deportivos | 1 |
| Ajustes · Preferencias | Alimentos, deporte, unidades, tema claro/oscuro | 1 |
| Ajustes · Notificaciones | Por categoría, tope diario, silencio | 5 |
| Ajustes · Privacidad e IA | Consentimientos, datos sensibles, qué se envía | 1 → 8 |
| Ajustes · Datos | Estado de sincronización, exportar, importar, copia de seguridad, eliminar cuenta | 1 |
| Ajustes · Integraciones | Calendarios, salud | 10 |

**Total aproximado:** unas 85 pantallas, de las cuales unas 25 forman el MVP.
