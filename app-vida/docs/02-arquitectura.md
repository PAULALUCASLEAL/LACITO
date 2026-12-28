# 2. Propuesta de arquitectura

## Visión general

```mermaid
flowchart TB
  subgraph Telefono["Teléfono (funciona sin conexión)"]
    UI["Pantallas · Expo Router"]
    DOM["Dominio · TypeScript puro<br/>progresión · planificador · compra · nutrición · estadísticas"]
    PROP["Motor de propuestas<br/>vista previa → confirmación → auditoría"]
    REPO["Repositorios"]
    DB[("SQLite local<br/>fuente de verdad para la interfaz")]
    SYNC["Motor de sincronización<br/>cola de cambios"]
    NOTIF["Notificaciones locales"]
    UI --> DOM --> PROP --> REPO --> DB
    UI --> REPO
    DB <--> SYNC
    PROP --> NOTIF
  end
  subgraph Nube["Supabase"]
    AUTH["Auth"]
    PG[("PostgreSQL + RLS<br/>copia duradera")]
    ST["Storage privado<br/>fotos"]
    EF["Edge Functions<br/>asistente · exportación"]
  end
  LLM["Proveedor de IA"]
  SYNC <--> PG
  UI --> AUTH
  UI -. solo con conexión .-> EF
  EF --> LLM
  EF --> PG
```

Ideas clave:

- **El teléfono es autosuficiente.** La interfaz lee y escribe en SQLite. La red solo se usa para sincronizar y para el asistente.
- **Supabase es la copia duradera**, la vía para cambiar de teléfono y el lugar donde viven los secretos.
- **La lógica vive en el dominio**, no en las pantallas ni en la base de datos. Es TypeScript puro y probado.
- **Los cambios importantes pasan por un único mecanismo de propuestas.**

## Capas

| Capa | Responsabilidad | Reglas |
|------|-----------------|--------|
| `app/` (rutas) | Navegación y composición de pantallas | Sin lógica de negocio |
| `features/*/ui` | Componentes y hooks de cada módulo | Lee con consultas reactivas; escribe mediante casos de uso |
| `features/*/domain` | Reglas, cálculos, casos de uso | TS puro: sin React, sin SQL, sin red. Cobertura de pruebas alta |
| `features/*/data` | Repositorios y mapeo de tablas a entidades | Único sitio que conoce SQL |
| `core/` | Base de datos, sincronización, propuestas, notificaciones, tiempo, unidades | Sin dependencias hacia `features` |
| `supabase/` | Esquema Postgres, RLS, Edge Functions | Sin lógica de negocio duplicada salvo validación de seguridad |

Dependencias permitidas: `ui → domain → (interfaces)`, `data → domain`. El dominio define interfaces de repositorio; `data` las implementa. Así el dominio se prueba en memoria y podría reutilizarse en una Edge Function.

## Estructura de carpetas prevista

```
app/
  (auth)/                 inicio de sesión
  (tabs)/                 Hoy · Agenda · Entreno · Comida · Más
  workout/[sessionId]     modo entrenamiento (pantalla completa)
  cook/[recipeId]         modo cocina (pantalla completa)
src/
  features/
    day/  agenda/  training/  history/  calisthenics/  goals/
    nutrition/  menu/  recipes/  shopping/  pantry/  cooking/
    cardio/  mobility/  recovery/  habits/  stats/  assistant/  settings/
      domain/   data/   ui/
  core/
    db/           esquema, migraciones locales, cliente
    sync/         cola, subida, bajada, resolución de conflictos
    proposals/    tipos de operación, vista previa, aplicar, deshacer
    planning/     motor de restricciones de tiempo (compartido por day, cooking, menu)
    notifications/  time/  units/  validation/
  ui/             componentes base y tokens de diseño (neutros hasta definir la estética)
supabase/
  migrations/  functions/
```

## El motor de propuestas (pieza central)

Muchos requisitos comparten la misma forma: *algo sugiere cambios → Paula ve una vista previa → confirma, edita o rechaza*. Ocurre en la replanificación del día, la progresión de cargas, la generación de menú, las acciones del asistente y la actualización de la lista de la compra.

En lugar de resolverlo cinco veces, hay un solo mecanismo:

```
Propuesta {
  origen:       replanificador | progresión | asistente | generador de menú | …
  motivo:       texto explicable («Tienes clase de 16:00 a 18:00…»)
  operaciones:  [ crear | mover | modificar | eliminar  sobre entidades concretas ]
  impacto:      alto | bajo
}
```

1. Un generador (determinista, o la IA mediante herramientas) produce una `Propuesta`.
2. La interfaz la muestra como diferencias legibles: antes → después.
3. Paula acepta todo, acepta parte, edita o rechaza.
4. Al aplicar, las operaciones se ejecutan en una transacción, se guardan en el registro de auditoría y se pueden **deshacer**.

Reglas:

- Los eventos marcados como **fijos** (clases, trabajo, exámenes) nunca aparecen modificados en una propuesta salvo que Paula lo pida expresamente.
- Los cambios de bajo impacto y reversibles (marcar un hábito, añadir dos kiwis) se aplican directamente con opción de deshacer.
- La IA **no escribe en la base de datos**: solo puede devolver propuestas con operaciones de un catálogo cerrado y validado.

## El motor de planificación temporal

Compartido por «Mi día», la replanificación, el meal prep y el menú. Modelo:

- **Bloque:** intervalo con duración, categoría y tipo — *fijo* (no se mueve), *flexible* (ventana permitida) u *opcional*.
- **Restricciones:** no solapar, tiempos de desplazamiento, dependencias («cena después de entrenar», «comida principal 2-3 h antes de entrenar pierna»), ventanas de digestión configurables, horario de sueño.
- **Tiempo activo frente a pasivo:** una tarea de cocina con 8 min activos y 35 min de horno solo bloquea a Paula 8 minutos; el resto admite tareas compatibles.

Es un algoritmo determinista de colocación por prioridades (no hace falta un optimizador general): primero lo fijo, luego lo flexible por prioridad, luego lo opcional; si algo no cabe, se informa del conflicto con alternativas. Cada decisión deja una razón legible que se usa en la vista previa.

## Dominios deterministas principales

| Motor | Entrada | Salida |
|-------|---------|--------|
| Progresión | Últimas sesiones de un ejercicio, rango, RIR | Sugerencia: subir carga / mantener / revisar, con motivo |
| Récords | Series registradas | Récords por ejercicio y tipo (peso, repeticiones, 1RM estimado, menor asistencia) |
| Rutina abreviada | Plantilla, minutos disponibles | Versión reducida priorizando ejercicios principales |
| Lista de la compra | Menú, raciones, sobras, despensa | Ingredientes agrupados: necesario / a comprar / en casa |
| Escalado de recetas | Receta, raciones | Cantidades y medidas caseras |
| Nutrición | Comidas registradas, tabla de composición | Totales con cobertura de datos por nutriente |
| Meal prep | Menú, agenda, conservación | Sesiones de cocina y tareas previas (descongelar, etc.) |
| Preentrenamiento | Hora de entreno, última comida, despensa, tolerancia | Opciones ordenadas con motivo |
| Estadísticas | Historial | Agregados, mapa de calor, resúmenes |

## Asistente (Fase 8)

```mermaid
sequenceDiagram
  participant P as Paula
  participant A as App
  participant E as Edge Function
  participant L as Modelo de IA
  P->>A: «Hoy solo tengo 40 minutos de gimnasio»
  A->>E: mensaje + contexto mínimo autorizado
  E->>L: mensaje + catálogo de herramientas
  L-->>E: llamada: acortar_entrenamiento(hoy, 40)
  E-->>A: petición de herramienta
  A->>A: ejecuta el motor determinista en local
  A-->>E: resultado (propuesta)
  E->>L: resultado
  L-->>E: explicación en lenguaje natural
  E-->>A: explicación + propuesta
  A->>P: vista previa → confirmar
```

- Las herramientas se ejecutan **en el teléfono**, contra los datos locales y con los mismos motores que usa la interfaz. La IA nunca calcula.
- La Edge Function solo custodia la clave, aplica límites de uso y reenvía. No almacena conversaciones salvo que Paula lo active.
- Las herramientas de lectura devuelven datos reales; si no hay datos, lo dicen. El modelo recibe la instrucción de no rellenar huecos.

## Notificaciones

Locales, programadas por la app a partir de la agenda, el plan de cocina y los hábitos. Cada vez que cambia el plan se recalculan. Agrupadas por categoría, con un tope diario configurable y horas de silencio.

## Observabilidad y errores

- Errores de dominio tipados (no excepciones genéricas) y mensajes en español comprensibles.
- Estado de sincronización siempre visible en Ajustes (último éxito, cambios pendientes, errores).
- Registro local de diagnóstico exportable. Servicio externo de informes de fallos: opcional y sujeto a decisión (ver decisiones pendientes).
