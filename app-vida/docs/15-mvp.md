# 15. Propuesta de MVP

## Alcance aprobado por Paula (2026-12-28)

Sustituye a lo que difiera más abajo.

- **Cuentas:** «Continuar con Apple» y código por correo; Face ID opcional. Cada persona con sus datos (ADR 0008).
- **Configuración inicial:** nombre, combinación de colores y módulos visibles.
- **Hoy:** tareas del día con subtareas y notas, próximo entreno.
- **Agenda:** día, semana y mes; tipos de evento configurados (letra y color) con sus campos.
- **Entreno:** rutinas, semana con tic por entreno hecho, sesión activa con descanso, resumen, historial y año deportivo.
- **Colores:** las 16 combinaciones; «Color propio» después.
- **Distribución:** gratis, solo invitadas, por TestFlight.
- **Fuera de la primera versión:** Comidas (menú, recetas, compra, cocina), Notas, Objetivos, Hábitos, Ahorros y gastos, Wishlist, asistente de IA, integraciones. Sus pestañas no se muestran hasta que existan.

## Criterio

El MVP debe ser **útil en el día a día desde la primera semana** y empezar a acumular el dato más valioso y más difícil de reconstruir: el historial de entrenamiento.

Por eso el MVP es **«Mi día + Entrenamiento»** (Fases 1 y 2), y no la parte de alimentación: entrenar es la actividad más repetitiva y estructurada, la que más se beneficia de un registro rápido sin conexión, y la que ya tiene cinco años de historial esperando.

## Qué incluye

### Base
- Inicio de sesión y perfil con los datos iniciales.
- Funcionamiento sin conexión y sincronización automática.
- Exportación e importación completa de datos.
- Modo claro y oscuro con la estética acordada.

### Mi día (versión básica)
- Fecha y próximo evento.
- Línea de tiempo del día: clases, trabajo, estudio, entrenamiento y otros eventos.
- Crear, editar y mover eventos; repetición semanal para horarios de clase y trabajo.
- Entrenamiento previsto con acceso directo a empezarlo.
- Pasos del día (entrada manual).
- Rutina de flexibilidad como lista marcable.

### Entrenamiento
- Rutina inicial precargada (4 días de fuerza + natación) y totalmente editable.
- Modo entrenamiento: series con valores precargados de la última vez, temporizador de descanso automático, pausar y reanudar, sustituir, reordenar, añadir y quitar.
- Registro de peso, repeticiones, RIR y, cuando aplique, asistencia, goma, lastre y duración.
- Versión abreviada de la rutina según minutos disponibles.
- Récords personales detectados automáticamente.
- Sugerencias de doble progresión, explicadas y siempre con confirmación.
- Natación y bicicleta como registro simple (duración, distancia, sensaciones).

### Historial
- Calendario mensual con el tipo de entrenamiento de cada día.
- **Año deportivo:** mapa de calor por tipo (Pierna, Glúteo, Superior, Cardio, Descanso) con entrenamientos totales, media semanal y récords.
- Detalle de cualquier día y sesión.
- Importación del historial antiguo (CSV, JSON, texto semanal, manual), con semanas agregadas cuando no se conocen los días.

## Qué cubre del flujo maestro

| Paso | En el MVP |
|------|-----------|
| 4 · Cada mañana consulto mi día | Sí, sin comidas |
| 6 · Entreno y registro mis marcas | Sí, completo |
| 8 · Compruebo mi evolución | Parcial: calendario, año deportivo y récords |
| 1, 2, 3, 5, 7 | Fases siguientes |

## Qué queda fuera y por qué

| Fuera del MVP | Motivo | Llega en |
|---------------|--------|----------|
| Recetario, menú, compra, cocina | Bloque grande con mucho trabajo de datos; merece su propia entrega | Fases 3-5 |
| Replanificación inteligente y asistente | Necesitan que los demás módulos existan y tengan datos | Fase 8 |
| Árboles de habilidades, objetivos, hábitos | Valiosos pero no bloquean el uso diario | Fase 6 |
| Vistas de semana, mes y año de la agenda | La vista de día cubre el uso matinal | Fase 5 |
| Gráficas avanzadas y resúmenes | Requieren meses de datos | Fase 9 |
| Integraciones (calendarios, salud) | Complejidad alta, valor incremental | Fase 10 |

## Segunda entrega: «Comer y comprar» (Fases 3 y 4)

En cuanto el MVP esté en uso, la siguiente entrega añade recetario con las recetas iniciales, menú semanal y lista de la compra automática. Con ella quedan cubiertos los pasos 1 (menú) y 2, y una versión básica del 7.

## Criterios de aceptación del MVP

1. Paula completa una semana real de entrenamientos registrándolos solo en la app.
2. Un entrenamiento entero se registra **sin conexión** y aparece sincronizado después.
3. Registrar una serie habitual requiere **tres pulsaciones o menos**.
4. Cerrar la app a mitad de sesión no pierde ningún dato.
5. Al editar la rutina, las sesiones anteriores no cambian.
6. El historial importado aparece en el calendario y en el año deportivo; las semanas sin fechas exactas se muestran como totales semanales, sin días inventados.
7. Tras desinstalar y reinstalar, iniciar sesión recupera todos los datos.
8. Una exportación se puede importar en una instalación limpia con el mismo resultado.
9. Ninguna carga cambia sin confirmación de Paula.

## Lo que necesito para construirlo

Respuestas a las decisiones A3, A9 y B3 (A1, A2 y A4 resueltas) de [decisiones pendientes](14-decisiones-pendientes.md).
