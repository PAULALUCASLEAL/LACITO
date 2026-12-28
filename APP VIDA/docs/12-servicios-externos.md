# 12. Funcionalidades que requieren servicios externos

## Imprescindibles

| Servicio | Para qué | Funcionalidades afectadas | Si no está disponible |
|----------|----------|---------------------------|------------------------|
| **Supabase** (Auth, Postgres, Storage) | Cuenta, copia en la nube, restauración | Inicio de sesión, sincronización, cambio de teléfono, fotos en la nube | La app sigue funcionando en local; la exportación a archivo cubre la copia |
| **EAS Build** (Expo) o compilación local | Generar la app instalable | Distribución | Compilar en un Mac (iOS) o en cualquier equipo (Android) |
| **Cuenta de desarrollador de Apple** *(solo si iPhone)* | Firmar e instalar de forma estable; TestFlight | Distribución en iOS, notificaciones push, HealthKit | Instalaciones que caducan a los pocos días |

## Para la inteligencia (Fase 8)

| Servicio | Para qué | Funcionalidades afectadas | Si no está disponible |
|----------|----------|---------------------------|------------------------|
| **API de un modelo de lenguaje** (Claude) | Interpretar lenguaje natural, explicar, proponer | Asistente, registro de comidas por texto libre, generación asistida de menús, redacción de explicaciones | Todo lo demás funciona: replanificación, progresión, compra y nutrición son deterministas y tienen atajos manuales |
| **Supabase Edge Functions** | Custodiar la clave y limitar el uso | Las anteriores | Igual |

## Datos de referencia (se descargan una vez, no en tiempo de uso)

| Fuente | Para qué | Notas |
|--------|----------|-------|
| **USDA FoodData Central** | Composición nutricional | Dominio público; se importa un subconjunto a la app |
| **BEDCA** | Alimentos españoles | Revisar condiciones de reutilización antes de incluir datos |
| **Open Food Facts** *(opcional, futuro)* | Productos envasados por código de barras | Licencia abierta con atribución |
| **AESAN / EFSA** | Criterios de conservación y seguridad alimentaria | Se citan como fuente de las reglas |

Ninguna de estas fuentes se consulta mientras Paula usa la app: los datos viajan dentro de ella.

## Opcionales (Fase 10)

| Servicio | Para qué | Alternativa sin servicio |
|----------|----------|--------------------------|
| **Calendarios del teléfono** (Google, iCloud, Outlook ya configurados en el sistema) | Ver compromisos externos en la agenda | Introducir eventos a mano |
| **API de Google Calendar** | Escribir en Google Calendar o leer sin pasar por el teléfono | Calendarios del teléfono |
| **Apple Health / Health Connect** | Pasos, sueño y entrenamientos automáticos | Entrada manual |
| **Notificaciones push** (APNs / FCM vía Expo) | Avisos originados en el servidor | Notificaciones locales (cubren los casos descritos) |
| **Informes de fallos** (p. ej. Sentry) | Diagnóstico de errores | Registro local exportable |
| **Almacenamiento externo para copias** (cualquier nube de objetos) | Volcado periódico independiente de Supabase | Exportación manual a archivo |
| **Tiendas** (App Store, Google Play) | Distribución pública | TestFlight o instalación directa |

## Funcionalidades sin ningún servicio externo

Agenda, Mi día, entrenamiento completo, historial y mapa de calor, importación, recetario, menú, lista de la compra, despensa, modo cocina, plan de cocina, registro y evaluación nutricional, objetivos, calistenia, hábitos, cardio, flexibilidad, recuperación, estadísticas, resúmenes, notificaciones locales y exportación.

## Principio de diseño

Cada servicio externo queda detrás de una interfaz propia, de modo que se puede sustituir o retirar sin tocar el resto de la app. Ningún flujo diario (entrenar, cocinar, consultar el día) depende de que un tercero esté disponible.
