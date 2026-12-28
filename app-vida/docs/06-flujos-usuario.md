# 6. Flujos de usuario principales

## Flujo maestro: una semana con Paula Life OS

Recorrido definido por Paula. Es el hilo conductor del producto: cada fase del roadmap completa uno o más pasos.

```mermaid
flowchart LR
  A["1 · Domingo:<br/>organizo la semana"] --> B["2 · Lista<br/>de la compra"]
  B --> C["3 · Plan<br/>de cocina"]
  C --> D["4 · Cada mañana:<br/>Mi día"]
  D --> E["5 · Cambian<br/>los planes"]
  E --> D
  D --> F["6 · Entreno<br/>y registro"]
  F --> G["7 · Noche:<br/>reviso alimentación"]
  G --> D
  G --> H["8 · Cada mes:<br/>mi evolución"]
```

| Paso | Qué hace Paula | Qué hace la app | Flujo | Fase |
|------|----------------|-----------------|-------|------|
| 1 | Elige entrenamientos, revisa clases y trabajo, elige recetas | Muestra la semana, detecta huecos y conflictos | F1 | 4-5 |
| 2 | Pulsa «generar lista» | Agrupa ingredientes, calcula cantidades, descuenta lo que hay | F2 | 4 |
| 3 | Revisa el plan | Indica qué preparar, cuándo y cuánto tiempo | F3 | 5 |
| 4 | Abre la app | Agenda, comidas, entreno y obligaciones en una pantalla | F4 | 1 → 5 |
| 5 | Cambia el gimnasio de hora | Propone reorganizar comidas y recordatorios | F5 | 8 |
| 6 | Entrena | Enseña pesos anteriores, guarda series, detecta récords | F6 | 2 |
| 7 | Revisa el día | Sugerencias basadas en lo realmente comido | F7 | 3 → 8 |
| 8 | Consulta su evolución | Fuerza, habilidades, entrenos, objetivos, hábitos, organización | F8 | 9 |

---

## F1 · Planificación semanal (domingo)

1. Abrir **Planificar semana** (asistente guiado en tres pasos, se puede abandonar y retomar).
2. **Horarios:** la app muestra clases y trabajo recurrentes; Paula añade excepciones (examen, turno distinto).
3. **Entrenamientos:** la app propone colocar las 5 sesiones en huecos libres respetando descansos entre sesiones de pierna; Paula arrastra para ajustar.
4. **Menú:** duplicar una semana, generar propuesta o elegir comida a comida. Las franjas con poco tiempo antes o después se marcan para sugerir recetas rápidas o sobras.
5. Revisión del equilibrio semanal (lentejas ~2 días, pescado, variedad).
6. Confirmar → las comidas y sesiones aparecen en la agenda.

*Salida:* semana planificada. *Sin conexión:* funciona entero.

## F2 · Lista de la compra

1. Desde el menú confirmado, **Generar lista**.
2. La app lee recetas y raciones, suma ingredientes iguales, convierte unidades, resta despensa y sobras planificadas, y redondea a formatos de compra.
3. Cada línea muestra: *necesito 950 g · tengo 300 g · comprar ≈ 1 kg*.
4. Paula añade productos a mano y, en la tienda, marca lo comprado (una pulsación por producto, pantalla activa).
5. Al terminar, opción de pasar lo comprado a la despensa.
6. Si después cambia el menú: la lista se recalcula; lo comprado y lo manual no se tocan; las diferencias se señalan.

## F3 · Plan de cocina

1. La app cruza menú, agenda y conservación, y propone sesiones de cocina en huecos libres.
2. Cada sesión lista tareas ordenadas para solapar tiempos pasivos (horno) con trabajo activo.
3. Genera tareas previas con recordatorio: descongelar en nevera la víspera, dejar verduras cortadas, preparar el táper.
4. Paula acepta o mueve las sesiones.
5. Al cocinar entra en **modo cocina** (F9).

## F4 · Consulta matinal: Mi día

1. Abrir la app: se ve directamente el día.
2. Arriba: fecha y **próximo evento**. Debajo: línea de tiempo con todo (clases, trabajo, tareas, entreno, comidas, preparaciones).
3. Bloques compactos: pasos, hábitos pendientes, objetivos relevantes, tiempo libre, resumen nutricional, recuperación.
4. Cada elemento es accionable en una pulsación: marcar hecho, abrir receta, empezar entrenamiento, mover.

## F5 · Replanificar el día

Ejemplo: mover el entrenamiento de 08:00 a 18:00.

1. Paula arrastra el entrenamiento, usa un atajo de **Cambiar el plan** o se lo dice al asistente.
2. El planificador recalcula: mantiene lo fijo; adapta horarios de comidas; propone preentreno si queda un intervalo largo desde la comida; reorganiza la preparación de la cena para que no coincida con un tramo ocupado; reprograma recordatorios.
3. **Vista previa:** lista de cambios antes → después, cada uno con su motivo.
4. Paula acepta todo, desmarca los que no quiera o cancela.
5. Se aplica en bloque y se puede deshacer.

Reglas: no se tocan compromisos fijos; no se reducen calorías ni hidratos; los cambios nutricionales son de horario, comodidad digestiva y distribución.

Variantes con el mismo mecanismo: *no puedo entrenar* (propone recolocar la sesión en la semana), *solo tengo 40 min* (rutina abreviada), *como fuera* (libera ingredientes, ajusta compra y sobras), *no tengo tiempo de cocinar* (sobras, receta rápida o congelado disponible), *clase extra*, *estoy cansada* (opciones: mantener, reducir volumen, recuperación), *me falta un ingrediente* (sustituciones de la receta).

## F6 · Entrenar y registrar

1. **Empezar** la sesión prevista (o elegir otra, o la versión abreviada). Funciona sin conexión.
2. Por ejercicio: series previstas, rango, RIR objetivo, **último peso y repeticiones**, récord.
3. Registrar una serie: los campos vienen precargados con la última vez; ajustar y confirmar. Objetivo: 2-3 pulsaciones.
4. Arranca solo el temporizador de descanso, visible también con la pantalla bloqueada mediante notificación.
5. En cualquier momento: sustituir, reordenar, añadir serie, nota, pausar.
6. Si se cierra la app, la sesión se conserva y se reanuda.
7. **Terminar:** resumen con duración, récords detectados y sensaciones opcionales.
8. Después: sugerencias de progresión para la próxima sesión (doble progresión), que Paula acepta, edita o ignora.

## F7 · Revisión nocturna de la alimentación

1. La app muestra planificado frente a realizado. Lo planificado se confirma con una pulsación («lo comí tal cual») o se corrige.
2. Añadir extras rápido: fruta, snack, bebida, comida fuera.
3. Resumen: energía y macros aproximados, y cuánta parte de los datos es conocida.
4. Una a tres sugerencias concretas, basadas en lo comido y en sus gustos («pocas fuentes de vitamina C hoy: un kiwi o una naranja»).
5. Si entrenó y hay poca energía registrada: primero pregunta si falta algo por registrar.
6. Opcional: repaso de mañana (qué dejar preparado).

Tono: informativo, sin culpa; la referencia es la tendencia semanal, no el día.

## F8 · Revisión mensual

1. Resumen del mes: entrenamientos y horas, distribución por tipo, récords, progreso en habilidades, objetivos, hábitos, natación, flexibilidad, organización.
2. Comparación con meses anteriores.
3. Acceso al **Año deportivo** (mapa de calor por tipo de entrenamiento).
4. Revisar y ajustar objetivos para el mes siguiente.

Solo datos reales; los periodos sin datos se muestran como tales.

---

## Flujos de soporte

### F9 · Modo cocina
Elegir receta y raciones → ingredientes escalados → pasos de uno en uno → temporizadores simultáneos con nombre (patatas 35 min, pollo 12 min) → aviso de qué toca ahora → al terminar, registrar raciones obtenidas y dónde se guardan. Pantalla activa mientras dure, con permiso de Paula.

### F10 · Importar historial antiguo
Elegir formato → pegar o seleccionar archivo → la app interpreta y muestra una **vista previa** con lo entendido y lo dudoso → Paula corrige → confirmar. Las semanas con solo un total se guardan como registro semanal agregado, sin fechas inventadas. La importación es reversible por lotes.

### F11 · Progresión en calistenia
Al completar una sesión, la app evalúa hitos vinculados (p. ej. «10 flexiones») → propone marcarlos como conseguidos con la fecha → el árbol muestra el siguiente paso recomendado.

### F12 · Preentrenamiento
Responder en pocas pulsaciones (hora de entreno, última comida, hambre, digestión, tipo de sesión) → 2-4 opciones con ingredientes, cantidad, tiempo y motivo, o «no hace falta» → elegir, cambiar o rechazar.

### F13 · Asistente
Escribir o dictar → el asistente consulta datos reales mediante herramientas → responde y, si implica cambios, muestra una propuesta → confirmar. Las acciones quedan registradas y se pueden deshacer.

### F14 · Cambio de teléfono
Instalar → iniciar sesión → descarga completa con progreso → la app queda igual que en el anterior. Alternativa sin nube: restaurar desde un archivo de copia de seguridad.

### F15 · Exportar y eliminar
Ajustes → Datos → exportar todo (JSON + CSV + fotos en un archivo) o eliminar la cuenta (con exportación previa ofrecida y doble confirmación).
