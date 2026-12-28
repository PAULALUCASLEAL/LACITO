# 0008 — La app pasa de una sola usuaria a varias personas

- Estado: Aceptada (decisión de Paula, 2026-12-28)
- Fecha: 2026-12-28

## Contexto
El proyecto se planteó como app personal para Paula, con sus rutinas, recetas y preferencias como datos de partida. Paula ha decidido que la use más gente y que cada persona configure la suya (colores, tipos de evento, módulos).

## Decisión
- La app es multiusuaria: cada persona tiene su cuenta y sus datos, aislados por `user_id` con RLS (ya previsto en todas las tablas).
- Nada de Paula va fijo en el código. Sus rutinas, recetas, preferencias alimentarias y de ejercicio pasan a ser **datos de su cuenta**, no reglas de producto. Las reglas de producto generales (sin culpa, sin diagnósticos, confirmación antes de cambios, valores con fuente) se mantienen para todas.
- Configuración inicial al crear la cuenta: nombre, combinación de colores, módulos que se quieren usar y preferencias básicas. Todo se puede cambiar después.
- Preferencias por cuenta en `user_settings` (tema, módulos activos, unidades, tipos de evento).
- Nombres de pantallas neutros y textos objetivos, sin referencias personales.

## Alternativas consideradas
- **Seguir como app personal y adaptarla más tarde:** obligaría a rehacer datos iniciales, onboarding y textos.
- **Una instalación por persona con su propio backend:** inviable de mantener.

## Consecuencias
- Hace falta registro e inicio de sesión reales, recuperación de cuenta, borrado de cuenta y exportación de datos (exigidos además por la App Store y el RGPD).
- Publicar exige cuenta de desarrolladora de Apple, política de privacidad y revisión de la App Store; los datos de salud, ciclo, fotos y dinero requieren consentimiento explícito.
- El catálogo de alimentos y ejercicios deja de ser «los de Paula»: hace falta un catálogo base común más los elementos propios de cada cuenta.
- El coste del backend y de la IA crece con el número de personas: hay que decidir límites de uso y si habrá pago.
- La marca (nombre, icono) necesita comprobación de disponibilidad antes de publicar.
- El MVP sigue probándose primero con la cuenta de Paula.
