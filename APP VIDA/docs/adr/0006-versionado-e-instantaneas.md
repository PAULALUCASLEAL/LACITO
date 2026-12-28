# 0006 — Versionado de plantillas e instantáneas en el historial

- Estado: Propuesta
- Fecha: 2026-12-28

## Contexto
Modificar una rutina o una receta no debe alterar entrenamientos ni comidas ya registrados. El historial debe conservarse durante años.

## Decisión
- Rutinas y recetas tienen identidad estable y versiones inmutables; editar crea una versión nueva.
- Las sesiones copian los datos previstos de cada ejercicio (nombre, rangos, RIR, descanso) en el momento de iniciarse.
- Menús y registros de comida referencian la versión concreta de la receta.
- Borrado siempre lógico.

## Alternativas consideradas
- **Solo instantáneas:** historial seguro, pero sin trazabilidad de la evolución de una rutina.
- **Solo versiones:** obliga a reconstruir el estado histórico mediante uniones, frágil ante borrados.

## Consecuencias
- El historial es autosuficiente e inmutable.
- Algo más de almacenamiento y de complejidad en el editor.
- Las correcciones de un registro histórico son una acción explícita y auditada.
