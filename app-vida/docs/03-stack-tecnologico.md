# 3. Stack tecnológico recomendado

Valoración del stack propuesto por Paula: **es adecuado y lo mantengo casi íntegro.** Los matices están en cómo se combinan SQLite y Supabase, y en qué se pospone.

## Resumen

| Área | Elección | Estado |
|------|----------|--------|
| App | React Native + Expo (con *development build*) | Confirmo |
| Lenguaje | TypeScript estricto | Confirmo |
| Navegación | Expo Router | Confirmo |
| Base de datos local | SQLite (`expo-sqlite`) + Drizzle ORM | Confirmo, añado ORM |
| Backend | Supabase: Auth, PostgreSQL, Storage, Edge Functions | Confirmo |
| Sincronización | Motor propio sencillo (cola de cambios, última escritura gana) | **A decidir** — alternativa: PowerSync |
| Estado de interfaz | Consultas reactivas sobre SQLite + Zustand para estado efímero | Propuesta |
| Validación | Zod | Propuesta |
| Notificaciones | `expo-notifications`, solo locales al principio | Matizo |
| Calendarios | `expo-calendar` (calendarios del teléfono, lectura) | Matizo |
| Salud | HealthKit / Health Connect | Fase 10 |
| IA | Edge Function → API de Claude con uso de herramientas | Propuesta |
| Pruebas | Jest + React Native Testing Library; Maestro para E2E | Propuesta |
| CI/CD | GitHub Actions + EAS Build / EAS Update | Propuesta |

## Justificación

### React Native + Expo + TypeScript
- Una sola base de código para iOS y Android: protege la inversión si Paula cambia de teléfono.
- Expo cubre con módulos oficiales casi todo lo necesario: SQLite, notificaciones, calendario, almacenamiento seguro, mantener la pantalla encendida, sistema de archivos, compartir.
- Hará falta una *development build* (no basta Expo Go) para notificaciones completas, integración de salud y tareas en segundo plano. No es un problema, pero conviene saberlo desde el principio.
- Alternativas descartadas: nativo (Swift/Kotlin) duplica el trabajo; Flutter es válido pero no aporta nada que compense salir del ecosistema TypeScript compartido con Supabase; una PWA no ofrece garantías suficientes de almacenamiento local, notificaciones ni pantalla activa.

### SQLite local + Drizzle
- SQLite es el almacenamiento más fiable disponible en un móvil y permite consultas reales (historial de años, estadísticas) sin conexión.
- Drizzle aporta esquema tipado, migraciones versionadas y consultas reactivas, con poco peso. El mismo lenguaje de esquema sirve para describir Postgres, lo que reduce divergencias.
- Alternativa: WatermelonDB (trae sincronización propia, pero API más rígida y mantenimiento más irregular).

### Supabase
- Postgres real: restricciones, índices, SQL para análisis y copias de seguridad estándar (`pg_dump`). Si Supabase desapareciera, los datos se llevan a cualquier Postgres.
- Seguridad por fila (RLS), autenticación y almacenamiento de archivos integrados.
- Edge Functions como backend mínimo para custodiar la clave de IA.

### Sincronización: la decisión más delicada
Dos opciones razonables (detalle en [estrategia offline](08-estrategia-offline.md) y [ADR 0003](adr/0003-sincronizacion.md)):

| | Motor propio | PowerSync |
|---|---|---|
| Qué es | Cola local de cambios + subida/bajada por `updated_at` | Servicio especializado de sincronización SQLite ↔ Postgres |
| A favor | Sin dependencia ni coste adicional; simple para una sola usuaria; control total | Menos código propio; probado en producción; consultas reactivas |
| En contra | Hay que escribirlo y probarlo bien | Otro proveedor del que depender durante años; servicio adicional que mantener |
| Encaje | Bueno: una usuaria, uno o dos dispositivos, datos mayormente de «solo añadir» | Bueno, pero sobredimensionado para este caso |

**Recomiendo motor propio**, aislado tras una interfaz para poder sustituirlo. El caso de uso (una persona, casi nunca dos dispositivos editando lo mismo a la vez) es el más favorable posible.

### Estado e interfaz
- La base de datos local es el estado. Las pantallas se suscriben a consultas; no hay caché de servidor que gestionar.
- Zustand solo para estado efímero (entrenamiento en curso, temporizadores, borradores de formularios).
- Listas con FlashList; gráficos con una única librería a elegir en la Fase 9; animaciones con Reanimated (ya incluida en Expo).

### Fechas y recurrencia
- Instantes en UTC; fecha local y zona horaria guardadas para los conceptos de día.
- Recurrencia con el estándar **RRULE** (iCalendar), compatible con Google Calendar y demás.
- Librería de fechas ligera (`date-fns`) o API `Temporal` según soporte en el momento de implementar.

### Inteligencia artificial
- Llamadas solo desde una Edge Function; la clave nunca toca el teléfono.
- Uso de herramientas (tool use) con un catálogo cerrado y esquemas validados.
- Modelo configurable en el servidor: se puede cambiar sin publicar una versión de la app.

### Datos nutricionales
- **USDA FoodData Central** como base (dominio público, descarga completa y API).
- **BEDCA** para alimentos españoles, previa revisión de sus condiciones de reutilización.
- Se importa un subconjunto curado (los alimentos que Paula usa de verdad, unos cientos) a la tabla `foods`, guardando fuente e identificador original de cada valor. Ver [ADR 0007](adr/0007-fuentes-nutricionales.md).

### Pruebas y calidad
- **Unitarias (Jest):** todo el dominio. Es donde más valor hay: progresión, compra, conversiones, planificador.
- **Integración:** repositorios contra SQLite real en memoria; sincronización contra Supabase local.
- **E2E (Maestro):** registrar un entrenamiento sin conexión, generar lista de la compra, replanificar un día.
- ESLint, Prettier, comprobación de tipos y pruebas en cada *push* mediante GitHub Actions.

## Qué se pospone deliberadamente

| Elemento | Motivo | Cuándo |
|----------|--------|--------|
| Notificaciones push | Las locales cubren los casos descritos | Si surge un caso real |
| API de Google Calendar | Verificación, tokens y servidor; el calendario del teléfono da lo mismo en lectura | Fase 10, si hace falta escritura |
| Apple Health / Health Connect | Permisos y revisión; la entrada manual de pasos basta al principio | Fase 10 |
| Importación `.xlsx` nativa | Dependencia extra; CSV cubre el caso | Si resulta incómodo |
| Sistema de diseño definitivo | Pendiente de definir con Paula | Tras la Fase 0 |

## Dependencias previstas (lista corta, a propósito)

`expo`, `expo-router`, `expo-sqlite`, `drizzle-orm`, `@supabase/supabase-js`, `expo-secure-store`, `expo-notifications`, `expo-calendar`, `expo-keep-awake`, `expo-file-system`, `expo-sharing`, `expo-document-picker`, `zod`, `zustand`, `rrule`, `react-native-reanimated`, `@shopify/flash-list`. Cualquier otra requiere justificación (regla de `CLAUDE.md`).
