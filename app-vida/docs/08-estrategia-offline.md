# 8. Estrategia de funcionamiento offline

## Principio

**La app funciona siempre contra la base de datos del teléfono.** La red es un extra que sirve para hacer copia, restaurar y usar el asistente. Ninguna pantalla espera a un servidor para mostrar o guardar datos.

## Qué funciona sin conexión

| Funcionalidad | Sin conexión |
|---------------|--------------|
| Mi día, agenda, tareas, hábitos | Sí |
| Entrenar, temporizadores, récords, progresión | Sí |
| Historial, calendario, estadísticas | Sí |
| Recetario, menú, lista de la compra, despensa | Sí |
| Modo cocina y plan de cocina | Sí |
| Registro de comidas y evaluación nutricional | Sí (los datos de composición están en el teléfono) |
| Replanificación determinista | Sí |
| Notificaciones locales | Sí |
| Exportar copia a un archivo | Sí |
| Asistente en lenguaje natural | **No** — se indica claramente y se ofrecen los atajos manuales |
| Sincronización, restauración en otro teléfono | No |
| Calendarios externos | Solo lo ya leído |

## Sincronización

Propuesta: motor propio sencillo (ver [ADR 0003](adr/0003-sincronizacion.md)).

### Escritura

1. Toda escritura se hace en una transacción local que, además, anota el cambio en `sync_outbox`.
2. Cuando hay red, el motor sube los cambios pendientes por lotes, en orden, con *upsert* idempotente (reintentar es seguro).
3. Si falla, reintenta con espera creciente. Los cambios nunca se pierden: siguen en la cola.

### Lectura

1. Por cada tabla, se piden al servidor las filas con `updated_at` posterior a la última descarga.
2. Se aplican en local, salvo que la fila tenga un cambio local pendiente (entonces se resuelve el conflicto).

### Cuándo se sincroniza

Al abrir la app, al volver a primer plano, al recuperar conexión, tras terminar un entrenamiento o confirmar un menú, y manualmente desde Ajustes. No hace falta tiempo real.

### Conflictos

El escenario es favorable: una sola persona, normalmente un solo dispositivo. Los conflictos solo aparecen si se editan los mismos datos en dos dispositivos sin sincronizar entre medias.

| Tipo de dato | Regla |
|--------------|-------|
| Registros de «solo añadir» (series, comidas, pasos, mediciones) | No hay conflicto: cada uno tiene su UUID |
| Edición de la misma fila | Gana la última escritura (`updated_at`); la versión descartada queda en `audit_logs` |
| Borrado frente a edición | Gana el borrado lógico; recuperable desde auditoría |
| Plantillas y recetas | No hay edición en sitio: cada cambio es una versión nueva |
| Sesión de entrenamiento en curso | Pertenece al dispositivo que la inició hasta que se cierra |

No se necesita nada más complejo (CRDT) para este caso.

### Relojes

`updated_at` lo pone el teléfono al escribir, pero el servidor registra además su propia marca de recepción, que es la que se usa como cursor de descarga. Así un reloj mal ajustado no hace que se salten cambios.

### Archivos

Las fotos (recetas propias, progreso) se guardan primero en el teléfono y se suben en segundo plano a un almacenamiento privado. La fila de datos guarda la referencia y el estado de subida.

## Datos de referencia

Alimentos, composición nutricional, ejercicios base y recetas iniciales se **incluyen dentro de la app** y se cargan en la primera apertura. Las actualizaciones del catálogo llegan con nuevas versiones de la app o por sincronización.

## Migraciones de esquema

- Migraciones locales versionadas que se ejecutan al arrancar, dentro de una transacción.
- Antes de una migración se hace una copia del archivo de base de datos; si falla, se restaura.
- El esquema del servidor siempre es compatible con la versión anterior de la app (cambios aditivos; lo que se retira, se retira en dos pasos).

## Copias de seguridad y recuperación

Objetivo: no perder el historial en ningún escenario razonable. Tres capas independientes:

| Capa | Qué es | Protege frente a |
|------|--------|------------------|
| 1 · Sincronización con Supabase | Copia continua en la nube | Pérdida, robo o rotura del teléfono; cambio de teléfono |
| 2 · Copias del servidor | Copias automáticas de Postgres (según plan) más un volcado periódico programado a un almacenamiento aparte | Fallo o borrado accidental en la nube |
| 3 · Exportación propia | Archivo completo (JSON + CSV + fotos) generado desde la app, guardado donde Paula quiera (Archivos, iCloud Drive, Google Drive) | Pérdida de acceso a la cuenta; desaparición del proveedor; decisión de irse |

Además:

- **Recordatorio de exportación** configurable (por ejemplo, mensual) con una sola pulsación.
- **Importar una exportación** restaura todo en una instalación limpia, con o sin Supabase.
- **Formato documentado y con número de versión**, legible sin la app (CSV abre en cualquier hoja de cálculo).
- **Prueba de restauración** como parte de las pruebas automáticas: exportar → instalar limpio → importar → comparar.

Aviso importante: el plan gratuito de Supabase pausa los proyectos inactivos y no incluye copias automáticas descargables. Ver [costes](13-costes.md) y [decisiones pendientes](14-decisiones-pendientes.md).

## Estado visible

En Ajustes → Datos: última sincronización correcta, cambios pendientes de subir, último error, fecha de la última exportación. Un indicador discreto avisa si hay cambios sin subir desde hace días.

## Casos límite previstos

- Entrenamiento iniciado sin conexión y cerrado días después: se sube completo al recuperar red.
- App cerrada por el sistema en mitad de una sesión: cada serie se guarda en el momento; la sesión se reanuda.
- Temporizadores con la app en segundo plano: se calculan por hora de fin (no por cuenta atrás en memoria) y se avisan con notificación local.
- Almacenamiento lleno: aviso antes de fallar; las fotos son lo primero que se puede liberar si ya están subidas.
- Cambio de zona horaria o de hora: los días se fijan con la fecha local guardada.
