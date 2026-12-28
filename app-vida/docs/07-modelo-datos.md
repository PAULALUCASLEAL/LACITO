# 7. Modelo de datos

Modelo relacional, idéntico en SQLite (teléfono) y PostgreSQL (Supabase), salvo tipos. Nombres en inglés y `snake_case`. Este documento describe el diseño; las migraciones SQL se escriben en la Fase 1.

## Convenciones

**Columnas comunes** a toda tabla de datos de usuaria:

| Columna | Tipo | Uso |
|---------|------|-----|
| `id` | UUID (v7, generado en el teléfono) | Clave primaria; permite crear sin conexión |
| `user_id` | UUID → `users` | Propietaria; base de la seguridad por fila |
| `created_at`, `updated_at` | instante UTC | Auditoría y sincronización |
| `deleted_at` | instante UTC, nulo | Borrado lógico |

Además:

- **Fechas de día:** `local_date` (`YYYY-MM-DD`) + `timezone` en todo lo que pertenece a un día.
- **Unidades:** gramos, mililitros, kilogramos, metros, segundos.
- **Enumerados:** texto con restricción `CHECK` (fáciles de migrar).
- **Planificado / realizado:** tablas separadas, o un campo `status` explícito cuando es el mismo objeto.
- **Datos de referencia** (alimentos, ejercicios base): `user_id` nulo = catálogo común de solo lectura; con `user_id` = creados por Paula.

## Versionado e inmutabilidad

Requisito: cambiar una rutina o una receta no puede alterar el historial.

1. **Versiones.** `workout_templates` y `recipes` son la «identidad»; su contenido vive en `*_versions`. Editar crea una versión nueva; las antiguas no se modifican.
2. **Instantáneas.** Al iniciar una sesión se copian a `workout_session_exercises` el nombre, el rango, el RIR y el descanso previstos. Aunque se borre el ejercicio o cambie la rutina, la sesión sigue completa.
3. **Referencias a versión.** `meal_plan_entries` y `food_logs` apuntan a `recipe_version_id`.
4. **Sin borrado físico.** Solo `deleted_at`.

## Diagrama (entidades principales)

```mermaid
erDiagram
  users ||--|| user_profiles : tiene
  users ||--o{ calendar_events : crea
  recurring_events ||--o{ calendar_events : genera
  workout_templates ||--o{ workout_template_versions : versiona
  workout_template_versions ||--o{ workout_template_exercises : contiene
  exercises ||--o{ workout_template_exercises : usa
  workout_sessions ||--o{ workout_session_exercises : contiene
  workout_session_exercises ||--o{ workout_sets : registra
  workout_sets ||--o{ personal_records : origina
  calendar_events ||--o| workout_sessions : planifica
  recipes ||--o{ recipe_versions : versiona
  recipe_versions ||--o{ recipe_ingredients : lleva
  recipe_versions ||--o{ recipe_steps : describe
  foods ||--o{ recipe_ingredients : es
  foods ||--o{ food_nutrients : compone
  meal_plans ||--o{ meal_plan_entries : incluye
  recipe_versions ||--o{ meal_plan_entries : planifica
  meal_plan_entries ||--o{ food_logs : se_cumple_en
  meal_plans ||--o{ shopping_lists : origina
  shopping_lists ||--o{ shopping_list_items : contiene
  foods ||--o{ pantry_items : almacena
  meal_plans ||--o{ cooking_plans : origina
  cooking_plans ||--o{ cooking_tasks : contiene
  goals ||--o{ goal_milestones : divide
  goals ||--o{ goal_measurements : mide
  skill_trees ||--o{ skill_milestones : contiene
  skill_milestones ||--o{ skill_progress : registra
  habits ||--o{ habit_logs : registra
```

## Tablas por dominio

### Identidad y preferencias

| Tabla | Campos clave | Notas |
|-------|--------------|-------|
| `users` | `id`, `email` | Espejo de `auth.users` de Supabase |
| `user_profiles` | `display_name`, `height_cm`, `training_since`, `session_minutes_default` | El peso no va aquí: es una serie temporal |
| `body_measurements` | `local_date`, `weight_kg`, otras opcionales | Añadida: el brief da «peso inicial», lo que implica historial |
| `user_preferences` | `key`, `value_json` | Gustos, exclusiones, objetivos de pasos, tema, consentimientos |
| `nutrient_targets` | `nutrient_code`, `min`, `max`, `unit`, `valid_from`, `source` | Rangos orientativos editables, con historial |

### Agenda

| Tabla | Campos clave | Notas |
|-------|--------------|-------|
| `calendar_events` | `title`, `category`, `starts_at`, `ends_at`, `local_date`, `all_day`, `location`, `travel_minutes`, `priority`, `status`, `flexibility` (`fixed`/`flexible`/`optional`), `window_start`, `window_end`, `notes`, `recurring_event_id`, `original_start`, `linked_type`, `linked_id`, `external_source`, `external_id` | `linked_*` conecta con sesión, comida, tarea de cocina o hábito |
| `recurring_events` | plantilla del evento + `rrule`, `valid_from`, `valid_until` | Estándar RRULE; las excepciones son filas en `calendar_events` con `original_start` |
| `event_dependencies` | `event_id`, `depends_on_event_id`, `type`, `offset_minutes` | «Cena después de entrenar» |
| `event_reminders` | `event_id`, `minutes_before` | |
| `tasks` | `title`, `due_date`, `priority`, `status`, `estimated_minutes`, `event_id` | |

Las repeticiones no se materializan indefinidamente: se generan en una ventana móvil y solo se guardan las que se modifican o se completan.

### Entrenamiento

| Tabla | Campos clave | Notas |
|-------|--------------|-------|
| `exercises` | `name`, `equipment_type` (`barbell`/`machine`/`dumbbell`/`cable`/`bodyweight`/`weighted_bodyweight`/`assisted`/`band`), `machine_label`, `load_mode`, `progression_type` (`load`/`reps`/`assistance`/`time`/`technique`), `primary_muscles`, `secondary_muscles`, `technique`, `common_mistakes`, `media_ref`, `video_url`, `variant_of_id` | `machine_label` («Hammer») evita comparar máquinas distintas |
| `exercise_alternatives` | `exercise_id`, `alternative_id`, `reason` | |
| `workout_templates` | `name`, `kind`, `display_category`, `archived` | `display_category` alimenta el mapa de calor |
| `workout_template_versions` | `template_id`, `version`, `objective`, `is_short_variant`, `target_minutes` | Las versiones abreviadas son versiones marcadas |
| `workout_template_exercises` | `version_id`, `exercise_id`, `position`, `sets`, `reps_min`, `reps_max`, `per_side`, `rir_target`, `rest_seconds`, `priority` | `priority` decide qué se conserva al abreviar |
| `workout_sessions` | `local_date`, `started_at`, `ended_at`, `paused_seconds`, `status` (`planned`/`in_progress`/`completed`/`incomplete`/`skipped`), `template_version_id`, `display_category`, `feeling`, `notes`, `source` (`app`/`import`) | |
| `workout_session_exercises` | `session_id`, `exercise_id`, `position`, **instantánea:** `exercise_name`, `planned_sets`, `reps_min`, `reps_max`, `rir_target`, `rest_seconds`; `substituted_from_id` | |
| `workout_sets` | `session_exercise_id`, `set_number`, `kind` (`warmup`/`working`), `weight_kg`, `reps`, `rir`, `rpe`, `assistance_kg`, `band_type`, `duration_seconds`, `per_side`, `completed`, `notes` | |
| `personal_records` | `exercise_id`, `record_type` (`max_weight`/`max_reps`/`est_1rm`/`min_assistance`/`max_duration`), `value`, `set_id`, `achieved_on` | Siempre por ejercicio concreto |
| `progression_suggestions` | `exercise_id`, `session_id`, `suggestion`, `reason`, `status` (`pending`/`accepted`/`edited`/`dismissed`) | Añadida: recomendaciones explicables y con decisión registrada |
| `historical_training_aggregates` | `period_type` (`week`), `period_start`, `workout_count`, `precision` (`exact`/`approximate`), `source`, `import_batch_id`, `notes` | Semanas con solo un total; **sin fechas diarias** |
| `import_batches` | `format`, `imported_at`, `row_count`, `raw_ref` | Añadida: permite deshacer una importación |

### Calistenia

| Tabla | Campos clave |
|-------|--------------|
| `skill_trees` | `name`, `description`, `is_custom` |
| `skill_milestones` | `tree_id`, `parent_id`, `position`, `name`, `criteria_type`, `criteria_json`, `exercise_id`, `instructions`, `is_guideline` |
| `skill_progress` | `milestone_id`, `status`, `current_value`, `achieved_on`, `evidence_set_id`, `notes` |

### Cardio, flexibilidad y recuperación

| Tabla | Campos clave |
|-------|--------------|
| `cardio_sessions` | `local_date`, `kind` (`swim`/`bike`/`other`), `duration_seconds`, `distance_m`, `intensity`, `feeling`, `elevation_m`, `avg_speed`, `bike_type`, `stroke`, `laps`, `pool_length_m`, `notes` |
| `swimming_intervals` | `session_id`, `position`, `stroke`, `distance_m`, `duration_seconds`, `rest_seconds` |
| `step_logs` | `local_date` (única), `steps`, `source` (`manual`/`health`) |
| `mobility_exercises` | `name`, `instructions`, `default_sets`, `default_seconds`, `per_side` |
| `mobility_sessions` | `local_date`, `duration_seconds`, `feeling`, `exercises_json`, `notes` |
| `mobility_measurements` | `local_date`, `metric` (`fingers_to_floor_cm`…), `value`, `photo_ref` |
| `recovery_logs` | `local_date` (única), `sleep_hours`, `sleep_quality`, `energy`, `stress`, `fatigue`, `soreness`, `motivation`, `discomfort_notes` |
| `cycle_logs` | `local_date`, `phase`, `notes` — tabla aparte por sensibilidad; solo si se activa |

### Alimentos y recetas

| Tabla | Campos clave | Notas |
|-------|--------------|-------|
| `foods` | `name`, `shopping_category`, `default_unit`, `density_g_per_ml`, `household_measures_json`, `purchase_formats_json`, `data_source`, `source_food_id`, `is_estimate`, `tags` | `tags` incluye grupos (fruta, pescado azul, legumbre) para los indicadores de variedad |
| `food_nutrients` | `food_id`, `nutrient_code`, `amount_per_100g`, `unit`, `source` | **Ausencia de fila = desconocido** (no cero) |
| `recipe_categories` | `name`, `position` | |
| `recipes` | `name`, `is_favorite`, `rating`, `archived`, `status` (`verified`/`draft_proposal`) | `draft_proposal` = redactada por el equipo, pendiente de validar |
| `recipe_versions` | `recipe_id`, `version`, `description`, `servings`, `weight_basis` (`raw`/`cooked`), `active_minutes`, `passive_minutes`, `oven_temp_c`, `appliances`, `utensils`, `nutrition_goal`, `storage_fridge_days`, `freezable`, `freezer_months`, `reheating`, `allergens`, `photo_ref`, `personal_notes` | Tiempo total = activo + pasivo |
| `recipe_category_links` | `recipe_id`, `category_id` | Una receta puede estar en varias |
| `recipe_ingredients` | `version_id`, `food_id`, `grams`, `amount_text`, `household_measure`, `role` (`main`/`spice`/`dressing`/`sauce`/`optional`), `position` | Rangos del brief («40-50 g») se guardan como valor medio + texto original |
| `recipe_steps` | `version_id`, `position`, `text`, `timer_seconds`, `is_passive`, `temp_c` | `is_passive` alimenta el plan de cocina |
| `recipe_substitutions` | `version_id`, `ingredient_id`, `substitute_food_id`, `note` | |
| `recipe_pairings` | `recipe_id`, `side_recipe_id` | Guarniciones y salsas compatibles |

### Menú, registro, compra, despensa y cocina

| Tabla | Campos clave | Notas |
|-------|--------------|-------|
| `meal_plans` | `week_start` (lunes), `status`, `is_favorite`, `name` | |
| `meal_plan_entries` | `plan_id`, `local_date`, `slot` (`breakfast`/`mid_morning`/`lunch`/`snack`/`pre_workout`/`dinner`/`fruit`/`dessert`), `recipe_version_id`, `servings`, `locked`, `is_leftover_of_entry_id`, `eating_out`, `free_text` | **Planificado** |
| `food_logs` | `local_date`, `slot`, `logged_at`, `plan_entry_id`, `recipe_version_id`, `servings`, `eating_out`, `notes`, `input_text` | **Realizado** |
| `food_log_items` | `log_id`, `food_id`, `grams`, `household_measure`, `quantity`, `is_estimate` | Añadida: detalle por alimento |
| `shopping_lists` | `plan_id`, `generated_at`, `status` | |
| `shopping_list_items` | `list_id`, `food_id`, `custom_name`, `category`, `needed_grams`, `pantry_grams`, `to_buy_text`, `to_buy_grams`, `is_manual`, `purchased`, `purchased_at` | Las tres cantidades del requisito |
| `pantry_items` | `food_id`, `custom_name`, `quantity`, `unit`, `location` (`fridge`/`freezer`/`pantry`), `purchased_on`, `expires_on`, `status`, `cooked_from_recipe_version_id`, `servings`, `notes` | También guarda raciones cocinadas |
| `cooking_plans` | `plan_id`, `generated_at`, `status` | |
| `cooking_tasks` | `cooking_plan_id`, `recipe_version_id`, `kind` (`cook`/`thaw`/`prep`/`pack`/`store`), `scheduled_start`, `active_minutes`, `passive_minutes`, `servings`, `event_id`, `status`, `completed_at` | |

### Objetivos, hábitos y logros

| Tabla | Campos clave |
|-------|--------------|
| `goals` | `name`, `domain`, `horizon` (`daily`/`weekly`/`monthly`/`yearly`/`open`), `start_value`, `target_value`, `unit`, `direction`, `target_date`, `priority`, `status`, `linked_exercise_id`, `linked_metric`, `notes` |
| `goal_milestones` | `goal_id`, `name`, `target_value`, `position`, `achieved_on` |
| `goal_measurements` | `goal_id`, `measured_on`, `value`, `source` (`manual`/`auto`), `evidence_ref` |
| `habits` | `name`, `rrule`, `times_per_period`, `preferred_time`, `reminder`, `show_in_agenda`, `archived` |
| `habit_logs` | `habit_id`, `local_date`, `status` (`done`/`skipped`/`not_applicable`), `value` |
| `achievements` | `kind`, `title`, `achieved_on`, `evidence_type`, `evidence_id` — siempre con evidencia real |

### Notas, dinero, wishlist y enlaces (añadido con el diseño)

| Tabla | Campos clave | Notas |
|-------|--------------|-------|
| `note_folders` | `name`, `position` | |
| `notes` | `folder_id`, `title`, `pinned`, `archived` | |
| `note_blocks` | `note_id`, `position`, `kind` (`text`/`heading`/`check`/`link`), `text`, `checked` | Contenido por bloques, como en Notas |
| `note_tags` | `note_id`, `tag` | |
| `task_notes` | `task_id`, `body` | Las subtareas son `tasks` con `parent_id` |
| `links` | `owner_type`, `owner_id`, `url`, `title`, `source`, `image_path` | Polimórfica: nota, tarea, deseo, receta |
| `expense_categories` | `name`, `color_token`, `position` | |
| `budgets` | `month`, `amount_cents`, `currency` | |
| `expenses` | `local_date`, `amount_cents`, `currency`, `category_id`, `note` | Apuntado a mano; sin conexión bancaria |
| `savings_goals` | `name`, `target_cents`, `target_date` | |
| `savings_entries` | `goal_id`, `local_date`, `amount_cents` | |
| `wishlist_items` | `name`, `price_cents`, `currency`, `priority`, `savings_goal_id`, `purchased_at` | |
| `event_types` | `name`, `letter`, `color_token`, `fields_json`, `position`, `is_default` | Tipos de evento configurables; `calendar_events.type_id` los referencia |

Cambios en tablas existentes: `tasks.parent_id`; `calendar_events.type_id` y `details_json` (campos propios del tipo); `user_preferences` guarda `theme` (id de tema o colores propios) y `enabled_modules`. El dinero se guarda en céntimos enteros. Los datos de dinero son sensibles: RLS y nunca a un proveedor de IA sin confirmación.

### Sistema

| Tabla | Campos clave | Notas |
|-------|--------------|-------|
| `notifications` | `kind`, `scheduled_for`, `title`, `body`, `linked_type`, `linked_id`, `group_key`, `status` | |
| `assistant_actions` | `conversation_id`, `request_text`, `proposal_json`, `status` (`proposed`/`applied`/`rejected`/`undone`), `explanation` | |
| `audit_logs` | `occurred_at`, `actor` (`user`/`assistant`/`system`), `entity_type`, `entity_id`, `operation`, `before_json`, `after_json`, `proposal_id` | Base del «deshacer» |
| `sync_outbox` | `table_name`, `row_id`, `operation`, `queued_at`, `attempts` | **Solo local** |
| `sync_state` | `table_name`, `last_pulled_at` | **Solo local** |

## Catálogo de nutrientes

`nutrient_code` es un catálogo fijo: energía, proteína, hidratos, grasas, fibra, hierro, calcio, magnesio, potasio, zinc, yodo, vitaminas A, C, D, E, K, B1, B2, B3, B6, folato, B12 y omega-3 (EPA+DHA y ALA). Los totales siempre se acompañan de la **cobertura**: qué fracción de lo comido tiene dato para ese nutriente.

## Índices principales

| Tabla | Índice | Para qué |
|-------|--------|----------|
| Todas | `(user_id, updated_at)` | Sincronización incremental |
| `calendar_events` | `(user_id, local_date)`, `(recurring_event_id, original_start)` | Mi día, agenda |
| `workout_sessions` | `(user_id, local_date)`, `(user_id, status)` | Calendario, mapa de calor |
| `workout_session_exercises` | `(exercise_id, session_id)` | «Última vez» de un ejercicio |
| `workout_sets` | `(session_exercise_id, set_number)` | Sesión en curso |
| `personal_records` | `(exercise_id, record_type)` | Récords |
| `food_logs`, `meal_plan_entries` | `(user_id, local_date, slot)` | Día y semana |
| `food_nutrients` | `(food_id, nutrient_code)` único | Cálculo nutricional |
| `recipe_ingredients` | `(version_id)`, `(food_id)` | Compra, «qué puedo cocinar» |
| `habit_logs`, `step_logs`, `recovery_logs` | `(user_id, local_date)` | Mi día, tendencias |

## Restricciones

- Claves foráneas con `ON DELETE RESTRICT` (nada desaparece en cascada).
- Unicidad: `step_logs(user_id, local_date)`, `recovery_logs(user_id, local_date)`, `meal_plans(user_id, week_start)`, `(template_id, version)`, `(recipe_id, version)`.
- `CHECK`: `reps >= 0`, `weight_kg >= 0`, `rir` entre 0 y 10, `ends_at > starts_at`, `reps_min <= reps_max`, `servings > 0`.

## Seguridad por fila

RLS activado en todas las tablas. Patrón:

- Datos de usuaria: lectura y escritura solo si `user_id = auth.uid()`.
- Catálogo común (`foods`, `food_nutrients`, `exercises` con `user_id` nulo): lectura para usuarias autenticadas; escritura solo desde migraciones.
- `audit_logs`: solo inserción y lectura; sin actualización ni borrado.
- `cycle_logs` y fotos: política propia y sincronización opcional.

## Correspondencia con la lista solicitada

Todas las entidades pedidas en el brief están cubiertas (`Users` … `AuditLogs`). Añadidas por necesidad del diseño: `body_measurements`, `event_dependencies`, `event_reminders`, `workout_template_versions`, `recipe_versions`, `recipe_category_links`, `recipe_substitutions`, `recipe_pairings`, `food_log_items`, `progression_suggestions`, `mobility_measurements`, `cycle_logs`, `import_batches`, `sync_outbox`, `sync_state`.

## Implementado en SQLite local (a 2026-12-28)

Migraciones 1–3 de `src/core/db/migrations.ts`:

- `user_preferences`, `workout_templates`, `weekly_plan_entries`, `workout_sessions` (estado `in_progress` o `completed`, `started_at`, `completed_at`, instantánea `template_name`).
- `tasks` (`parent_id` para subtareas, `notes`), `event_types`, `calendar_events` (`details_json` con los datos propios del tipo).
- `exercises`, `workout_template_exercises` (`target_sets`, `rest_seconds`), `session_sets` (instantánea `exercise_name`, `weight_kg`, `reps`, `rir`, `completed_at`).

Las series de una sesión se crean al empezarla con los valores de la última vez; nunca se suben solas. Un récord exige historial previo del ejercicio.
