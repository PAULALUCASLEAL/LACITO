# CLAUDE.md — Paula Life OS

Instrucciones permanentes del proyecto. Se aplican a cualquier trabajo dentro de `app-vida/`.

## Qué es

Aplicación móvil para varias personas (ADR 0008; Paula es la primera usuaria y quien decide el producto), cada una con su cuenta y su configuración, que integra agenda, entrenamiento, nutrición, cocina, objetivos y hábitos. Offline-first, pensada para usarse durante años sin perder historial. Documentación completa en `docs/`.

## Estado y forma de trabajar

- El proyecto avanza **por fases** (`docs/10-roadmap.md`). No adelantar trabajo de fases posteriores.
- **Fase actual: 1 (base y primera versión).** Diseño y arquitectura aprobados por Paula el 2026-12-28. Alcance en `docs/15-mvp.md`.
- La **estética está decidida** (ver «Interfaz»). Nombre e icono siguen pendientes de su aprobación.
- Toda decisión arquitectónica relevante se registra como ADR en `docs/adr/`. Si se cambia una decisión, se crea un ADR nuevo que sustituye al anterior; no se reescribe el antiguo.
- Mantener `docs/` al día cuando cambie el comportamiento, el modelo de datos o el alcance.
- Idioma: documentación e interfaz en **español**. Código (identificadores, nombres de tablas, commits) en **inglés**.

## Reglas de producto (no negociables)

1. **No inventar datos.** Nunca generar entrenamientos, comidas, eventos, fechas ni valores nutricionales que Paula no haya introducido o que no procedan de una fuente identificada. Lo desconocido se muestra como desconocido.
2. **Planificado ≠ realizado.** Son datos distintos en el modelo y en la interfaz.
3. **El historial es inmutable.** Cambiar una rutina o receta nunca altera sesiones o comidas ya registradas (versionado + instantáneas).
4. **Confirmación antes de cambios importantes.** Replanificaciones, cambios de carga, modificaciones hechas por el asistente y cualquier cambio sobre compromisos fijos pasan por una vista previa y requieren confirmación. Nunca subir peso automáticamente.
5. **Determinista para calcular, IA para interpretar.** Cálculos, conversiones, estadísticas, cantidades, progresión y conflictos horarios son código determinista y probado. La IA solo interpreta lenguaje natural, explica y propone; actúa a través de herramientas tipadas.
6. **Nutrición sin culpa.** No recomendar déficits agresivos, compensaciones por no entrenar, ni reducir calorías o hidratos automáticamente. Sin alimentos «prohibidos». Una ingesta estimada baja no es una deficiencia clínica.
7. **Motivación positiva.** No penalizar descansos, no fomentar rachas compulsivas, no pedir «compensar» pasos.
8. **Sin diagnósticos médicos.** Los hitos y recomendaciones son orientativos.
9. **Valores nutricionales con fuente.** Proceden de bases de datos de composición (USDA FoodData Central, BEDCA…), con su origen guardado. Un modelo de lenguaje nunca es la única fuente. Las estimaciones se etiquetan como tales.
10. **Preferencias de Paula** (datos de su cuenta, no reglas para las demás; ver `docs/anexos/datos-iniciales.md`): sin avena, plátano, yogur, tortilla de patatas ni legumbres distintas de lentejas, lentejas rojas y garbanzos; sin correr, sin sentadilla convencional, sin trabajo específico de gemelos; meriendas siempre opcionales; abdominales cortos.
11. **Menos pulsaciones.** Registrar algo debe ser más rápido que no usar la app. Uso a una mano, cómodo en el gimnasio y en la cocina.

## Reglas técnicas

- **TypeScript estricto** (`strict`, `noUncheckedIndexedAccess`). Sin `any` salvo justificación comentada.
- **Arquitectura por módulos** (`src/features/<módulo>/{domain,data,ui}`). El `domain` es TypeScript puro: sin React, sin SQLite, sin red, y con pruebas unitarias.
- **Offline-first:** la interfaz lee y escribe siempre en SQLite local. Nada del flujo de entrenamiento o de cocina puede depender de la red.
- **Sincronización:** cada tabla sincronizable lleva `id` (UUID generado en cliente), `user_id`, `created_at`, `updated_at`, `deleted_at`. Borrado lógico siempre; nunca borrado físico de datos de usuaria salvo eliminación de cuenta.
- **Migraciones:** todo cambio de esquema va en una migración versionada (local y Supabase a la vez). Nunca editar una migración ya publicada.
- **Fechas:** instantes en UTC (ISO 8601); los conceptos «de día» (sesión, comida, hábito) guardan además la fecha local (`YYYY-MM-DD`) y la zona horaria.
- **Unidades:** SI en almacenamiento (g, ml, kg, m, s). La conversión a medidas caseras es de presentación.
- **Validación:** todos los datos que cruzan una frontera (formularios, importaciones, red, respuestas de IA) se validan con esquemas.
- **Secretos:** ninguna clave de API ni secreto en la app móvil ni en el repositorio. Las claves de IA viven solo en el backend (Edge Functions). En el cliente solo la URL y la clave pública (`anon`) de Supabase, protegidas por RLS.
- **RLS activado en todas las tablas** de Supabase, con políticas por `user_id`.
- **Dependencias:** no añadir ninguna sin justificar por qué no basta con lo que ya hay. Preferir módulos de Expo mantenidos oficialmente.
- **Pruebas:** la lógica de dominio nueva lleva pruebas unitarias. Los flujos críticos (registrar entrenamiento, generar lista de la compra, sincronizar) llevan pruebas de integración.
- **Commits:** pequeños, en inglés, en imperativo, con prefijo convencional (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).

## Estructura prevista (a partir de la Fase 1)

```
app-vida/
├── CLAUDE.md
├── README.md
├── docs/                 # documentación y ADR
├── src/
│   ├── app/              # rutas (Expo Router)
│   ├── features/         # un directorio por módulo: domain / data / ui
│   ├── core/             # db, sync, propuestas, notificaciones, fechas, unidades
│   └── ui/               # componentes reutilizables y tokens de diseño
├── supabase/
│   ├── migrations/       # esquema Postgres + RLS
│   └── functions/        # Edge Functions (IA, exportación)
└── assets/
```

## Comandos

Desde `app-vida/`:

- `npm install` — dependencias. Para añadir un paquete de Expo, usar la versión de `node_modules/expo/bundledNativeModules.json`.
- `npm run typecheck` — tipos (`tsc --noEmit`).
- `npm test` — pruebas unitarias (Jest, `*.test.ts`).
- `npm run ios` — abrir en el simulador de iPhone (requiere Mac con Xcode).
- `npx expo export --platform web` — compilación web, solo para revisar pantallas en navegador (necesita las cabeceras COOP/COEP por SQLite).

Las rutas viven en `src/app/` (Expo Router). Las migraciones de SQLite están en `src/core/db/migrations.ts`: solo se añaden entradas nuevas.

## Interfaz (diseño aprobado por Paula el 2026-12-28)

- Fuente de verdad visual: `docs/16-sistema-de-diseno.md`. No cambiar el aspecto sin su aprobación.
- Pestañas: Hoy · Agenda · Entreno · Comidas · Más. Nombres neutros.
- Sobrio: blanco, texto y cifras; listas en lugar de tarjetas; un botón principal por pantalla; fuente del sistema.
- Texto objetivo: sin frases explicativas ni motivacionales, sin emojis en la interfaz.
- Los colores son un tema que elige cada persona (16 combinaciones más color propio); ningún color de marca va fijo en los componentes, solo tokens.
- Entreno gira en torno a la semana con tic por entreno hecho. Agenda con tipos de evento configurados (letra y color).
- Módulos añadidos al brief: Notas, tareas con subtareas y notas, Ahorros y gastos, Wishlist, enlaces (también de TikTok).
