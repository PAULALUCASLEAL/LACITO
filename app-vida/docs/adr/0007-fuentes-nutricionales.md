# 0007 — Datos nutricionales curados con fuente explícita

- Estado: Propuesta
- Fecha: 2026-12-28

## Contexto
La evaluación nutricional debe basarse en bases de datos fiables, nunca en un modelo de lenguaje como única fuente, y distinguir entre dato conocido, estimación y desconocido. Debe funcionar sin conexión.

## Decisión
- Catálogo propio y reducido (los alimentos que Paula usa), incluido dentro de la app.
- Fuente principal: USDA FoodData Central. Complemento para alimentos españoles: BEDCA, previa revisión de sus condiciones de uso.
- Cada valor guarda su fuente e identificador de origen. La ausencia de valor significa «desconocido», no cero.
- Los totales se muestran junto con la cobertura de datos por nutriente.
- Las medidas caseras se definen por alimento, marcadas como estimación.

## Alternativas consideradas
- **Consultar una API en línea en cada uso:** no funciona sin conexión y depende de un tercero.
- **Importar una base completa:** miles de alimentos irrelevantes y más difícil de verificar.
- **Valores generados por IA:** descartado por requisito.

## Consecuencias
- Resultados trazables y honestos sobre lo que no se sabe.
- Trabajo manual de curación al añadir alimentos nuevos.
- Micronutrientes poco cubiertos (yodo, vitaminas D y K) aparecerán a menudo como dato insuficiente.
