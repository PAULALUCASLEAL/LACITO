# 14. Decisiones que necesito que tomes

Ordenadas por urgencia. Cada una incluye mi recomendación; si no tienes preferencia, se aplica.

## A · Bloquean el inicio de la Fase 1

| # | Decisión | Opciones | Recomendación |
|---|----------|----------|---------------|
| A1 | ~~¿Qué teléfono usas?~~ | **Decidido: iPhone** | Implica cuenta de desarrollador de Apple (99 USD/año) para instalar de forma estable, distribución por TestFlight y Apple Health como integración de salud. La app sigue siendo compatible con Android por si cambias |
| A2 | ~~¿Tienes acceso a un Mac?~~ | **Decidido: sí** | Se puede compilar y probar en local con Xcode y el simulador, además de en la nube con EAS |
| A3 | ~~Estética~~ | **Decidido** | Diseño aprobado el 2026-12-28: ver `16-sistema-de-diseno.md` |
| A4 | ~~Nombre de la carpeta~~ | **Decidido: `app-vida`** | Renombrada. Sigue abierta, sin urgencia, la opción de un repositorio propio |
| A5 | ~~Método de acceso~~ | **Decidido** | «Continuar con Apple» + código por correo; Face ID opcional para abrir la app |
| A6 | **Sincronización** | Motor propio · PowerSync | Motor propio ([ADR 0003](adr/0003-sincronizacion.md)) |
| A7 | **Plan de Supabase al empezar** | Gratuito · Pro | Gratuito, con exportación y volcado periódico; revisar a los meses |
| A8 | **¿Apruebas el ajuste del roadmap?** | Agenda mínima en la Fase 1 · mantener el orden original | Aprobar el ajuste |
| A9 | ~~MVP~~ | **Decidido** | Primera versión: cuentas, colores, Hoy (tareas), Agenda con tipos de evento y Entreno. Comidas, Notas, Ahorros y Wishlist después |

## B · Necesarias para la Fase 2 (entrenamiento)

| # | Decisión | Recomendación |
|---|----------|---------------|
| B1 | **RIR objetivo y descansos por ejercicio.** No los indicaste | Valores por defecto editables: RIR 1-3; 2-3 min en ejercicios principales, 60-90 s en accesorios |
| B2 | **Incrementos de carga** disponibles en tu gimnasio (discos pequeños, saltos de las máquinas) | Indicarlos por ejercicio al usarlo por primera vez |
| B3 | **Formato de tu historial de 5 años.** ¿Dónde está y cómo es (app, notas, Excel, fotos)? | Enviarme una muestra para diseñar el importador a medida |
| B4 | **Categorías del año deportivo.** Tu ejemplo usa Pierna, Glúteo, Superior, Cardio, Descanso | Mantener esas cinco; añadir Movilidad y Calistenia como opcionales. ¿Cómo quieres ver un día con dos actividades? |
| B5 | **Imágenes y vídeos de ejercicios** | Ilustraciones sencillas creadas para la app + enlace opcional a un vídeo que elijas tú; fotos propias si quieres |
| B6 | **Asistencia en fondos:** ¿máquina asistida (kilos), gomas o ambas? | Registrar ambas |
| B7 | **Natación:** longitud de tu piscina | Guardarla en el perfil |

## C · Necesarias para las Fases 3-5 (alimentación y cocina)

| # | Decisión | Recomendación |
|---|----------|---------------|
| C1 | **¿Garbanzos solos**, o únicamente combinados con lentejas? | Solo combinados, hasta que indiques lo contrario |
| C2 | **Otras restricciones:** alergias, intolerancias, alimentos que te sientan mal | Necesito el dato; no lo supongo |
| C3 | **Recetas incompletas** (guarniciones, salsas, varias cenas) | Las redacto como borradores marcados «propuesta» y tú las validas o corriges |
| C4 | **«Cereales integrales sin avena»:** ¿qué producto concreto? | Indicar uno o dos |
| C5 | **Verduras genéricas** («200 g de verduras»): ¿cuáles sueles usar? | Lista corta de favoritas para concretar al planificar |
| C6 | **Frutas que te gustan** (solo sé que el plátano no) | Lista corta |
| C7 | **Equipo de cocina:** horno, air fryer, microondas, batidora, olla rápida, congelador | Necesito el dato para tiempos y plan de cocina |
| C8 | **¿Para cuántas personas cocinas?** | Asumo solo para ti salvo que digas otra cosa |
| C9 | **Fotos de recetas** | Tus propias fotos al cocinar; mientras tanto, una ilustración por categoría |
| C10 | **Horario habitual de comidas y de sueño** | Para valores por defecto del planificador |
| C11 | **Día y lugar de la compra habitual** | Para formatos de compra y recordatorios |
| C12 | **Tolerancia digestiva antes de entrenar** (café con leche, crema de cacahuete, tiempo mínimo tras comer) | Preguntarlo la primera vez que uses el selector de preentreno |

## D · Necesarias para la Fase 8 (inteligencia)

| # | Decisión | Recomendación |
|---|----------|---------------|
| D1 | **¿Quieres asistente con IA en la nube?** Implica enviar parte de tus datos a un proveedor | Sí, con consentimiento por categorías; recuperación y ciclo excluidos por defecto |
| D2 | **Tope mensual de gasto en IA** | Empezar con un tope bajo y ajustarlo con uso real |
| D3 | **¿Guardar el historial de conversaciones?** | Solo en el teléfono |
| D4 | **Entrada por voz** | Usar el dictado del teclado del sistema (sin desarrollo adicional) |

## E · Privacidad y datos

| # | Decisión | Recomendación |
|---|----------|---------------|
| E1 | **Fotos de progreso:** ¿solo en el teléfono o también en la nube? | Solo en el teléfono, incluidas en la exportación |
| E2 | **Ciclo menstrual:** si lo activas, ¿se sincroniza? | Tu elección al activarlo; por defecto desactivado |
| E3 | **Bloqueo de la app** con biometría | Opcional; recomendado para las secciones sensibles |
| E4 | **Informes de fallos a un servicio externo** | No; registro local exportable |
| E5 | **Frecuencia del recordatorio de exportación** | Mensual |

## F · Pueden esperar

| # | Decisión | Cuándo |
|---|----------|--------|
| F1 | ~~¿Gratis o de pago?~~ | **Decidido** | Gratis al principio; el pago se decide cuando funcione |
| F2 | ~~¿Cómo entra la gente?~~ | **Decidido** | Solo invitadas, por TestFlight |
| F3 | Publicación en tiendas o uso privado | Fase 10 |
| F4 | ~~Asistente de IA~~ | **Decidido** | Fuera de la primera versión; se añade más adelante |
| F5 | Finanzas personales como módulo | Tras la Fase 10 |
| F6 | Idioma: solo español o preparada para más | Recomiendo solo español, con textos centralizados |

## Lo mínimo para empezar

A1, A2 y A4 ya están resueltas (iPhone, con Mac, carpeta `app-vida`). Quedan: **A3 (estética), A9 (MVP) y B3 (muestra de tu historial)**. Con eso puedo comenzar la Fase 1 aplicando mis recomendaciones en el resto.

## Decisiones nuevas tras pasar a app para varias personas (ADR 0008)

| N.º | Decisión | Opciones | Recomendación |
|---|---|---|---|
| F1 | **¿Gratis o de pago?** | Gratis · suscripción · pago único | Gratis al principio con pocas personas invitadas; decidir el pago cuando funcione |
| F2 | **¿Cómo entra la gente?** | Solo invitadas (TestFlight) · abierta en la App Store | Empezar con invitadas por TestFlight |
| F3 | **Cuenta de desarrolladora de Apple** (99 USD al año) | A tu nombre · de empresa | A tu nombre para empezar |
| F4 | **Asistente de IA para todas** | Incluido con límite de uso · solo de pago · desactivado al inicio | Límite de uso por persona |
| F5 | **Nombre definitivo e icono** | «bloom.» u otro | Comprobar disponibilidad antes de decidir |
| F6 | **Idiomas** | Solo español · español e inglés | Solo español al inicio, preparado para traducir |
