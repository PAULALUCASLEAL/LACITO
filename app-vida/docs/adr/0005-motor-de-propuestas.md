# 0005 — Motor único de propuestas

- Estado: Propuesta
- Fecha: 2026-12-28

## Contexto
Replanificación, progresión de cargas, generación de menú, acciones del asistente y actualización de la lista de la compra comparten un patrón: sugerir cambios, mostrarlos y aplicarlos solo con confirmación.

## Decisión
Un único mecanismo: los generadores producen una `Propuesta` (origen, motivo, lista de operaciones sobre entidades, impacto). La interfaz muestra antes → después; Paula acepta todo, parte o nada. Al aplicar se ejecuta en una transacción, se registra en `audit_logs` y se puede deshacer. Los eventos fijos nunca se modifican sin petición expresa. Los cambios de bajo impacto se aplican directamente con opción de deshacer.

## Alternativas consideradas
- **Lógica de confirmación específica en cada módulo:** duplicación e incoherencias de comportamiento.

## Consecuencias
- Comportamiento uniforme y auditable para cualquier cambio automático.
- Un catálogo de operaciones que mantener y validar.
- Sirve de frontera de seguridad para la IA.
