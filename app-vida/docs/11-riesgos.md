# 11. Riesgos y dificultades técnicas

Probabilidad e impacto: Alta / Media / Baja.

## Riesgos principales

| # | Riesgo | Prob. | Impacto | Mitigación |
|---|--------|-------|---------|------------|
| 1 | **Alcance excesivo.** 18 módulos para una sola persona; el proyecto se alarga y se abandona antes de ser útil | Alta | Alto | Fases estrictas; MVP útil tras la Fase 2; cada fase entrega valor por sí sola |
| 2 | **Pérdida de datos** por error de sincronización o migración | Baja | Muy alto | Tres capas de copia; copia previa a cada migración; pruebas de restauración; borrado solo lógico |
| 3 | **Sincronización propia con errores sutiles** | Media | Alto | Diseño simple (última escritura gana, una usuaria); pruebas de integración; interfaz sustituible por PowerSync |
| 4 | **Calidad de los datos nutricionales.** Cobertura irregular de micronutrientes; alimentos españoles ausentes o distintos | Alta | Medio | Subconjunto curado; fuente por valor; cobertura visible; «desconocido» antes que inventado |
| 5 | **El replanificador propone cosas poco sensatas** | Media | Alto | Reglas explícitas y explicables; siempre vista previa; empezar por pocos escenarios bien resueltos; pruebas con días reales de Paula |
| 6 | **Fricción de registro.** Si registrar cuesta, se deja de usar | Media | Muy alto | Valores precargados, «lo comí tal cual», medir pulsaciones por tarea, revisar con Paula en cada fase |
| 7 | **La IA inventa o actúa sin permiso** | Media | Alto | Herramientas tipadas; cálculos deterministas; confirmación obligatoria; registro de acciones; deshacer |
| 8 | **Coste de IA imprevisible** | Baja | Medio | Límites en servidor; modelo configurable; contexto mínimo |
| 9 | **Dependencia de proveedores durante años** (Expo, Supabase, proveedor de IA) | Media | Medio | Postgres estándar y exportable; dominio en TS puro; proveedor de IA aislado en una función |
| 10 | **Mantenimiento a largo plazo.** Cada año hay que actualizar Expo/SDK y, en iOS, renovar la cuenta de desarrollador | Alta | Medio | Pocas dependencias; actualizaciones planificadas; pruebas automáticas que detecten roturas |
| 11 | **Repositorio compartido** con otro proyecto sin relación (`NAVIDAD THC`) complica CI/CD y permisos | Baja | Bajo | CI limitado a la carpeta `app-vida`; valorar un repositorio propio. (El riesgo de la ruta con espacios quedó resuelto al renombrar la carpeta) |
| 12 | **Recetas y pautas incompletas.** Guarniciones, salsas y varias cenas sin cantidades; RIR y descansos sin definir | Alta | Bajo | Redactar borradores marcados como propuesta y validarlos con Paula |
| 13 | **Seguridad alimentaria** en recomendaciones de conservación | Baja | Alto | Reglas conservadoras tomadas de fuentes oficiales (AESAN, EFSA), citadas; nunca generadas por IA |
| 14 | **Imágenes y vídeos** sin licencia | Media | Bajo | Fotos propias, ilustraciones creadas para el proyecto o enlaces externos; nada copiado |

## Dificultades técnicas concretas

### Temporizadores y segundo plano
Los sistemas móviles suspenden las apps. Los temporizadores deben calcularse por hora de finalización y avisar mediante notificación local programada. Varios temporizadores simultáneos en modo cocina implican varias notificaciones coordinadas. En iOS, las notificaciones pendientes tienen un máximo por app (64), lo que obliga a programar por ventanas.

### Recurrencia y zonas horarias
Eventos recurrentes con excepciones, cambios de hora y viajes son una fuente clásica de errores. Se usa el estándar RRULE, se guarda la hora local con su zona y se cubre con pruebas específicas (cambio de hora de marzo y octubre).

### Agregación de la lista de la compra
Sumar «media cebolla», «1 puerro» y «200 g de verduras» exige que cada alimento tenga peso por unidad y medidas caseras, y reglas de redondeo a formatos de compra. Los ingredientes genéricos («verduras») necesitan concretarse al planificar. Es más trabajo de datos que de código.

### Planificación con tiempos activos y pasivos
Solapar tareas de cocina respetando horno, fuegos y atención disponible es un problema de planificación con recursos. Se acota: pocos recursos modelados (horno, fuegos, atención), heurística por prioridad y resultado siempre editable.

### Comparabilidad de ejercicios
Distinguir máquinas, lastre y asistencia exige un modelo de carga por tipo de ejercicio y récords separados. El 1RM estimado solo tiene sentido en algunos ejercicios y rangos; se muestra como estimación y solo donde aplica.

### Importación de historial
Formatos libres, símbolos y datos parciales. La interpretación debe ser tolerante, mostrar siempre vista previa, no adivinar fechas y permitir deshacer la importación entera.

### Rendimiento con años de datos
Decenas de miles de series. Con índices adecuados SQLite responde bien, pero las estadísticas anuales conviene calcularlas con consultas agregadas (y, si hiciera falta, tablas resumen recalculables). Se probará con diez años de datos simulados.

### Interpretación de comidas en texto libre
«Un puñado de nueces» requiere tabla de medidas caseras por alimento. La IA identifica alimento y medida; la cantidad en gramos sale de la tabla, se muestra como estimación y se puede corregir.

### Integración de salud y calendarios
Permisos distintos por plataforma, compilación nativa, revisión de las tiendas en el caso de datos de salud y diferencias entre fabricantes en Android.

### Distribución
En iOS, instalar en un iPhone propio de forma estable requiere cuenta de desarrollador de pago; sin ella las instalaciones caducan a los pocos días. En Android se puede instalar directamente un archivo.

## Riesgos de producto

- **Sobrecarga de información** en «Mi día»: mitigar con secciones plegables y configurables.
- **Exceso de notificaciones:** tope diario, agrupación y desactivación por categoría desde el primer día.
- **Relación con la comida y el ejercicio:** evitar métricas y mensajes que fomenten rigidez; priorizar tendencias; revisar el tono de cada texto con Paula.
- **Falsa autoridad:** la app orienta, no diagnostica; los textos lo dejan claro sin llenar la interfaz de avisos.
