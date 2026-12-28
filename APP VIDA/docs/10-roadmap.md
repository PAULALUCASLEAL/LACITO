# 10. Roadmap de implementación

Se respeta el plan por fases de Paula, con **un ajuste**: una agenda mínima se adelanta a la Fase 1, porque el dashboard «Mi día» no puede existir sin eventos. El resto de la agenda sigue en la Fase 5.

Cada fase termina con algo utilizable en el teléfono de Paula. No se empieza una fase sin cerrar la anterior.

El tamaño es una estimación relativa de esfuerzo (S pequeño, M medio, L grande, XL muy grande), no un plazo.

## Resumen

| Fase | Nombre | Tamaño | Paso del flujo maestro que habilita |
|------|--------|--------|-------------------------------------|
| 0 | Análisis y arquitectura | — | — |
| 0.5 | Estética y sistema de diseño | S | — |
| 1 | Base de la aplicación | L | 4 (básico) |
| 2 | Entrenamiento e historial | XL | 6 |
| 3 | Recetario y nutrición | L | 7 (básico) |
| 4 | Menú semanal y compra | L | 1 (menú), 2 |
| 5 | Agenda y cocina | XL | 1 (completo), 3, 4 (completo) |
| 6 | Objetivos y habilidades | M | 8 (parcial) |
| 7 | Cardio y recuperación | M | — |
| 8 | Inteligencia | XL | 5, 7 (completo) |
| 9 | Estadísticas avanzadas | L | 8 |
| 10 | Integraciones y publicación | L | — |

**MVP = Fases 1 y 2** (ver [propuesta de MVP](15-mvp.md)).

## Fase 0 — Análisis y arquitectura *(este entregable)*

- Documentos 1-15, ADR iniciales, `CLAUDE.md`.
- **Salida:** Paula revisa, responde a las decisiones pendientes y aprueba la arquitectura.

## Fase 0.5 — Estética y sistema de diseño *(con Paula)*

- Colores, tipografía, iconografía, tono; modo claro y oscuro.
- Tokens de diseño y componentes base.
- Diseño de las pantallas clave: Mi día, modo entrenamiento, año deportivo.
- **Salida:** sistema de diseño aprobado.

## Fase 1 — Base de la aplicación

- Proyecto Expo + TypeScript estricto, lint, pruebas, CI.
- Navegación con pestañas.
- Supabase: proyecto, autenticación, esquema inicial, RLS.
- SQLite local con migraciones; capa de repositorios.
- Motor de sincronización y pantalla de estado.
- Perfil, preferencias y carga de datos iniciales.
- **Agenda mínima:** crear, editar y mover eventos; repetición semanal; vista de día.
- **Mi día (básico):** línea de tiempo, próximo evento, pasos manuales.
- Exportación e importación completa de datos.
- **Salida:** Paula inicia sesión, ve su día, crea eventos; los datos sobreviven a reinstalar la app.

## Fase 2 — Entrenamiento e historial

- Biblioteca de ejercicios y rutina inicial (4 días + natación como sesión simple).
- Editor de rutinas con versionado; versiones abreviadas.
- Modo entrenamiento: registro de series, temporizador, pausar, sustituir, reordenar.
- Récords personales y sugerencias de doble progresión.
- Calendario mensual, detalle de día y **año deportivo** (mapa de calor por tipo).
- Importación de historial (CSV, JSON, texto semanal, manual) y semanas agregadas.
- **Salida:** Paula entrena una semana completa usando solo la app, sin conexión, y ve su historial importado.

## Fase 3 — Recetario y nutrición

- Catálogo de alimentos con composición y fuente.
- Recetas iniciales cargadas, categorías, editor con versionado, favoritos y valoración.
- Escalado de raciones y medidas caseras.
- Estimación nutricional por receta con cobertura.
- Registro de comidas (planificado frente a realizado en su forma manual) y resumen diario.
- **Salida:** Paula consulta y edita recetas y registra lo que come en menos de un minuto al día.

## Fase 4 — Menú semanal y compra

- Planificador semanal con selector y filtros.
- Raciones, sobras, bloqueos, comidas fuera, duplicar y guardar semanas.
- Generador de propuesta por reglas (preferencias, frecuencias, variedad).
- Lista de la compra automática con las tres cantidades; recalculo al cambiar el menú.
- Despensa opcional y «qué puedo cocinar».
- **Salida:** Paula planifica el domingo y sale a comprar con la lista generada.

## Fase 5 — Agenda y cocina

- Vistas semana, mes y año; horarios recurrentes por periodo; tareas.
- Detección de conflictos y alternativas; flexibilidad y dependencias.
- Planificador temporal; plan de meal prep con tiempo activo y pasivo.
- Modo cocina con varios temporizadores y pantalla activa.
- Notificaciones locales configurables.
- Mi día completo.
- **Salida:** el flujo del domingo (pasos 1-3) funciona de principio a fin.

## Fase 6 — Objetivos y habilidades

- Objetivos con hitos, mediciones y medición automática desde el historial.
- Árboles de habilidades (muscle-up, flexiones, fondos) y habilidades personalizadas.
- Rutina de flexibilidad guiada y mediciones.
- Hábitos con frecuencia, recordatorio y presencia en la agenda.
- **Salida:** los objetivos iniciales se actualizan solos al entrenar.

## Fase 7 — Cardio y recuperación

- Natación con bloques, bicicleta, récords de cardio.
- Tendencias de pasos.
- Registro de recuperación y bienestar; ciclo opcional.
- Uso de la recuperación en las sugerencias de entrenamiento.
- **Salida:** todas las actividades de Paula quedan en el historial.

## Fase 8 — Inteligencia

- Replanificación del día con vista previa (determinista).
- Selector de preentrenamiento.
- Evaluación nutricional diaria y semanal con sugerencias concretas.
- Edge Function del asistente, catálogo de herramientas, consentimientos.
- Registro de comidas por texto libre.
- Generación de menús asistida.
- **Salida:** «hoy entreno a las seis» produce una propuesta correcta y explicada.

## Fase 9 — Estadísticas avanzadas

- Gráficas de cargas, volumen por grupo muscular, frecuencia.
- Estadísticas históricas y comparativas entre años.
- Resumen mensual y anual; logros.
- **Salida:** revisión mensual completa (paso 8).

## Fase 10 — Integraciones y publicación

- Calendarios externos; Apple Health / Health Connect.
- Pruebas E2E completas, rendimiento con años de datos simulados, accesibilidad.
- Distribución (TestFlight / instalación directa / tiendas, según se decida).
- Documentación final y guía de mantenimiento.

## Transversal a todas las fases

- Pruebas unitarias del dominio y de integración de cada módulo.
- Migraciones versionadas; nunca cambios destructivos.
- Documentación y ADR actualizados.
- Revisión con Paula al cerrar cada fase, usando la app con sus datos reales.

## Dependencias críticas entre fases

- La Fase 8 necesita datos reales de las fases 2-7 para ser útil.
- La evaluación nutricional (8) depende de la calidad del catálogo de alimentos (3).
- El plan de cocina (5) depende de que las recetas tengan tiempos activo/pasivo y conservación (3).
- El mapa de calor (2) y las estadísticas (9) dependen de la importación histórica (2).
