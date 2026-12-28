# 0002 — SQLite local como fuente de verdad de la interfaz

- Estado: Propuesta
- Fecha: 2026-12-28

## Contexto
La app debe funcionar sin conexión en el gimnasio y en la cocina, y a la vez no perder datos al cambiar de teléfono. El brief propone Supabase y SQLite sin precisar cuál manda.

## Decisión
La interfaz lee y escribe exclusivamente en SQLite local (`expo-sqlite` + Drizzle). Supabase (PostgreSQL) es la copia duradera y el medio de restauración. Ambos comparten el mismo esquema lógico.

## Alternativas consideradas
- **Supabase como fuente de verdad con caché local:** más simple al principio, pero la app queda limitada o inconsistente sin red.
- **Solo local, sin nube:** máxima privacidad, pero la recuperación depende de copias manuales.

## Consecuencias
- Todo funciona sin conexión salvo el asistente y la sincronización.
- El esquema se mantiene por duplicado (SQLite y Postgres); se mitiga generándolo desde una única definición.
- Los identificadores se generan en el teléfono (UUID).
