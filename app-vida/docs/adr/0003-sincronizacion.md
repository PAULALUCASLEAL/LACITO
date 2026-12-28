# 0003 — Sincronización propia con cola de cambios

- Estado: Propuesta (decisión A6 pendiente de Paula)
- Fecha: 2026-12-28

## Contexto
Hay que sincronizar SQLite con Postgres. Una sola usuaria, normalmente un solo dispositivo, datos mayoritariamente de «solo añadir». El proyecto pide pocas dependencias y debe durar muchos años.

## Decisión
Motor propio: cada escritura local se anota en una cola (`sync_outbox`); se sube por lotes con upsert idempotente; se descarga por tabla con cursor del servidor. Conflictos: última escritura gana por fila, con la versión descartada en auditoría. Borrado lógico. El motor queda detrás de una interfaz para poder sustituirlo.

## Alternativas consideradas
- **PowerSync:** solución probada con poco código propio; añade un proveedor y un servicio más que mantener.
- **WatermelonDB:** sincronización incluida, pero impone su propio modelo y API.
- **CRDT (p. ej. Yjs, Automerge):** innecesario sin edición concurrente real.

## Consecuencias
- Sin coste ni dependencia adicional; control total del comportamiento.
- Hay que escribir y probar el motor con cuidado (pruebas de integración contra Supabase local).
- Si aparecieran más dispositivos o usuarias, se reevalúa PowerSync.
