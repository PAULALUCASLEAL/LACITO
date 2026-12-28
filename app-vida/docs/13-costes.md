# 13. Posibles costes

> Las cifras son **orientativas**, basadas en las tarifas públicas conocidas al redactar este documento. Los proveedores las cambian; hay que comprobarlas en sus páginas antes de contratar. Importes en dólares porque así los publican.

## Costes por concepto

| Concepto | Coste orientativo | ¿Obligatorio? | Notas |
|----------|-------------------|---------------|-------|
| **Cuenta de desarrollador de Apple** | 99 USD/año | Solo con iPhone | Necesaria para instalar de forma estable, TestFlight y HealthKit |
| **Cuenta de Google Play** | 25 USD, pago único | No | Solo para publicar en la tienda; en Android la app se puede instalar directamente |
| **Supabase — plan gratuito** | 0 | — | Suficiente en capacidad para una persona. Limitaciones: el proyecto se pausa tras un periodo sin actividad y no incluye copias automáticas |
| **Supabase — plan Pro** | ~25 USD/mes | Recomendable a largo plazo | Sin pausas, copias diarias automáticas |
| **EAS Build (Expo)** | 0 en el plan gratuito | No | Cupo mensual limitado de compilaciones, suficiente para un proyecto personal; alternativa: compilar en local |
| **API de IA** | Variable; previsiblemente pocos euros al mes con uso personal | Solo para el asistente (Fase 8) | Depende del modelo y del uso. Se fija un tope mensual en el servidor |
| **Almacenamiento externo de copias** | Céntimos al mes | Opcional | Volcados comprimidos de una base de datos pequeña |
| **Dominio / correo propio** | ~10-15 USD/año | No | Solo si se quiere remitente propio en los correos de acceso |
| **Informes de fallos** | 0 en planes gratuitos | No | Opcional |
| **Bases de datos nutricionales** | 0 | — | USDA es de dominio público |
| **Recursos visuales** (iconos, ilustraciones, tipografías) | 0 a variable | Depende de la estética | Hay opciones libres de calidad; a decidir con la estética |

## Escenarios

### A · Mínimo (Android, sin asistente)
- Supabase gratuito + compilación con el cupo gratuito + instalación directa.
- **Coste: 0.**
- Contrapartida: hay que asumir la pausa por inactividad de Supabase (irrelevante si la app se usa a diario) y encargarse de las copias con la exportación propia y un volcado programado.

### B · Mínimo en iPhone
- Lo anterior + cuenta de desarrollador de Apple.
- **Coste: ~99 USD/año.**

### C · Recomendado para muchos años
- Supabase Pro + cuenta de Apple si aplica + asistente con tope de gasto.
- **Coste: ~25-35 USD/mes**, más 99 USD/año en iPhone.
- Aporta copias automáticas gestionadas y ausencia de pausas.

### Recomendación

Paula usa **iPhone**, así que el punto de partida es el escenario **B** (~99 USD/año). Mantenerlo durante el desarrollo y los primeros meses de uso, con la exportación propia y un volcado periódico como red de seguridad. Pasar a **C** cuando el historial acumulado justifique pagar por copias gestionadas, o cuando se active el asistente.

## Costes no monetarios

- **Tiempo de mantenimiento:** actualizar Expo y dependencias aproximadamente una vez al año, y recompilar.
- **Tiempo de Paula:** validar recetas redactadas como borrador, revisar cada fase con datos reales, importar el historial antiguo.
- **Renovaciones:** cuenta de Apple (anual) y certificados asociados.

## Control del gasto

- Tope mensual de uso de IA aplicado en el servidor, con aviso al acercarse.
- Modelo configurable sin publicar una nueva versión de la app.
- Fotos comprimidas antes de subirlas.
- Ningún servicio de pago se contrata sin decisión expresa de Paula.
