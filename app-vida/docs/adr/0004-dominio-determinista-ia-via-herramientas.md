# 0004 — Dominio determinista; IA solo mediante herramientas

- Estado: Propuesta
- Fecha: 2026-12-28

## Contexto
El brief exige no inventar datos, usar lógica determinista para cálculos y reservar la IA para interpretar lenguaje natural, explicar y proponer. Además, ninguna clave puede estar en la app.

## Decisión
- Toda regla y cálculo vive en módulos de dominio en TypeScript puro, con pruebas.
- El modelo de lenguaje se invoca solo desde una Edge Function que custodia la clave.
- El modelo actúa únicamente llamando a herramientas de un catálogo cerrado y validado; las herramientas se ejecutan en el teléfono contra los datos locales.
- El modelo nunca escribe datos: devuelve propuestas (ADR 0005).

## Alternativas consideradas
- **IA con acceso directo a la base de datos:** más flexible, pero sin garantías de exactitud ni de control.
- **Sin IA:** viable; se pierde la entrada en lenguaje natural. La arquitectura permite funcionar así.

## Consecuencias
- La app es plenamente funcional sin IA y sin conexión.
- Los resultados numéricos son reproducibles y verificables.
- Cada capacidad nueva del asistente requiere definir una herramienta.
