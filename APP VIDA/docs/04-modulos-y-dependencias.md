# 4. Mapa de módulos y dependencias

## Vista por capas

```mermaid
flowchart TB
  subgraph Experiencia
    DAY["1 · Mi día"]
    ASSIST["17 · Asistente"]
    STATS["16 · Estadísticas"]
  end
  subgraph Organización
    AGENDA["2 · Agenda"]
    HABITS["15 · Hábitos"]
    GOALS["6 · Objetivos"]
  end
  subgraph Entrenamiento
    TRAIN["3 · Entrenamientos"]
    HIST["4 · Historial deportivo"]
    CALI["5 · Calistenia"]
    CARDIO["12 · Cardio y pasos"]
    MOB["13 · Flexibilidad"]
    REC["14 · Recuperación"]
  end
  subgraph Alimentación
    RECIPES["9 · Recetario"]
    MENU["8 · Menú semanal"]
    SHOP["10 · Lista de la compra"]
    PANTRY["Despensa"]
    COOK["11 · Cocina y meal prep"]
    NUTR["7 · Nutrición"]
  end
  subgraph Núcleo
    PLAN["Planificador temporal"]
    PROP["Propuestas"]
    SET["18 · Configuración"]
  end

  DAY --> AGENDA & TRAIN & MENU & HABITS & GOALS & COOK & CARDIO & REC & NUTR
  ASSIST --> PROP
  STATS --> HIST & CARDIO & MOB & GOALS & HABITS & NUTR
  AGENDA --> PLAN
  HABITS --> AGENDA
  TRAIN --> AGENDA
  HIST --> TRAIN & CARDIO & MOB
  CALI --> TRAIN & GOALS
  GOALS --> HIST
  MENU --> RECIPES & AGENDA
  SHOP --> MENU & PANTRY
  COOK --> MENU & PLAN & PANTRY
  NUTR --> RECIPES & TRAIN
  PANTRY --> RECIPES
  REC --> TRAIN
  PLAN --> PROP
```

Una flecha `A → B` significa «A necesita datos o lógica de B». Todo depende de Configuración (preferencias) y del núcleo.

## Los 18 módulos

| # | Módulo | Qué aporta | Depende de | Lo usan |
|---|--------|-----------|------------|---------|
| 1 | Mi día | Línea de tiempo del día y replanificación | Casi todos | — |
| 2 | Agenda | Eventos, recurrencia, conflictos | Planificador | Mi día, Menú, Cocina, Hábitos, Entrenamientos |
| 3 | Entrenamientos | Rutinas, sesión en curso, progresión | Agenda | Historial, Calistenia, Nutrición, Recuperación |
| 4 | Historial deportivo | Calendario, mapa de calor, importación | Entrenamientos, Cardio, Flexibilidad | Estadísticas, Objetivos |
| 5 | Calistenia | Árboles de habilidades | Entrenamientos, Objetivos | Estadísticas |
| 6 | Objetivos | Metas con medición e hitos | Historial (medición automática) | Mi día, Estadísticas |
| 7 | Nutrición | Registro real, evaluación diaria y semanal, preentreno | Recetario, Entrenamientos | Mi día, Menú, Estadísticas |
| 8 | Menú semanal | Planificación de comidas | Recetario, Agenda | Compra, Cocina, Mi día |
| 9 | Recetario | Recetas, alimentos, composición | — | Menú, Nutrición, Cocina, Despensa |
| 10 | Lista de la compra | Agregación y estado de compra | Menú, Despensa | — |
| — | Despensa | Inventario opcional | Recetario | Compra, Cocina, Preentreno |
| 11 | Cocina y meal prep | Plan de preparación, modo cocina | Menú, Planificador, Despensa | Mi día |
| 12 | Cardio y actividad | Natación, bicicleta, pasos | — | Historial, Estadísticas, Nutrición |
| 13 | Flexibilidad | Rutinas y mediciones | — | Historial, Hábitos |
| 14 | Recuperación | Sueño, energía, molestias | Entrenamientos | Progresión, Mi día |
| 15 | Hábitos | Hábitos con frecuencia | Agenda | Mi día, Estadísticas |
| 16 | Estadísticas | Gráficas, resúmenes, logros | Todos los de registro | — |
| 17 | Asistente | Lenguaje natural sobre todo lo anterior | Propuestas + todos | — |
| 18 | Configuración | Perfil, preferencias, privacidad, copias | — | Todos |

La Despensa aparece como apartado 18 del brief sin número en la lista de módulos; se trata como módulo propio dentro del área de alimentación.

## Reacciones entre módulos

Lo que hace que el sistema sea «integral». Cada fila es un evento de dominio y sus consecuencias.

| Cuando… | …ocurre esto |
|---------|--------------|
| Se mueve o cancela un entrenamiento | Se propone reajustar horarios de comidas, preentreno, preparación de cena y recordatorios. **No** se reducen calorías |
| Se añade un evento fijo (clase extra) | Se detectan conflictos y se proponen alternativas para lo flexible |
| Se cambia una receta del menú | La lista de la compra se recalcula respetando lo ya comprado y lo añadido a mano; el plan de cocina se actualiza |
| Se confirma el menú semanal | Se puede generar lista de la compra y plan de meal prep; las comidas aparecen en la agenda |
| Se marca un producto como comprado | Opcionalmente entra en la despensa |
| Se termina de cocinar | Se registran raciones sobrantes (despensa/congelador) y la receta queda disponible como sobra planificable |
| Se registra una comida | Se actualizan resumen del día y tendencias semanales |
| Se completa una sesión | Se detectan récords, se evalúan hitos de habilidad y objetivos, se actualiza el historial y se calculan sugerencias de progresión para la próxima vez |
| Se alcanza un hito u objetivo | Se registra un logro con fecha (dato real) |
| Se registra mala recuperación varios días | La siguiente sesión puede sugerir reducir volumen (propuesta, nunca automático) |
| Se indica «tengo 40 minutos» | Se genera una versión abreviada de la rutina del día |
| Un hábito tiene hora | Aparece en la agenda del día y programa su recordatorio |

## Comunicación entre módulos

Sin acoplamiento directo entre pantallas. Dos mecanismos:

1. **Lectura:** un módulo consume a otro mediante su interfaz pública de dominio (p. ej. `menu` pide a `recipes` una receta escalada).
2. **Reacción:** eventos de dominio en memoria (`WorkoutCompleted`, `MealPlanChanged`, `EventMoved`…). Los módulos interesados se suscriben y generan, según el caso, una actualización directa de bajo impacto o una propuesta.

## Orden de construcción

Las dependencias marcan el orden: Configuración y núcleo → Entrenamientos → Historial → Recetario → Menú → Compra y Despensa → Agenda completa y Cocina → Objetivos, Calistenia, Hábitos, Flexibilidad → Cardio y Recuperación → Inteligencia → Estadísticas avanzadas → Integraciones. Coincide con las fases de Paula, con el ajuste de adelantar una agenda mínima (ver [roadmap](10-roadmap.md)).
