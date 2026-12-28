# 16 · Sistema de diseño e interfaz (Fase 0.5)

Estado: **pendiente de que Paula elija uno de los 5 diseños**. Nombre de trabajo «bloom.»; nombre, icono y estética no son definitivos hasta su aprobación.

Prototipo navegable (privado): https://claude.ai/artifact/W5dpxrAtvU3qzfK51TLX9E
Fuente: manual «bloom. — Manual visual» (25 páginas, 42 pantallas) y anexo de identidad visual.

## Navegación

Cinco pestañas: **Hoy · Agenda · Entreno · Comidas · Mi vida** (sustituye a «Comida / Más» de `05-inventario-pantallas.md`).
«Mi vida» agrupa: Mi libretita, Objetivos, Hábitos y bienestar, Ahorros y gastos, Wishlist, Mi revisión, asistente y Ajustes.

## Módulos añadidos tras el brief inicial

| Módulo | Qué hace | Datos (a añadir en `07-modelo-datos.md`) |
|---|---|---|
| Mi libretita | Notas estilo Notas de Apple / Notion: emoji de página, carpeta, etiquetas, fijadas, listas con círculos, bloques destacados, fotos, enlaces; pasar tarea a la agenda | `note_folders`, `notes`, `note_blocks`, `note_tags` |
| Tareas con desglose | Cada tarea se abre: subtareas tachables, notas y enlaces dentro | `tasks.parent_id`, `task_notes`, `links` |
| Ahorros y gastos | Presupuesto mensual, gastos por categoría, metas de ahorro. Apunte manual, sin conexión bancaria | `budgets`, `expense_categories`, `expenses`, `savings_goals`, `savings_entries` |
| Wishlist | Cosas que quiere comprar: precio, prioridad (pronto / algún día), foto, enlace (tienda, TikTok, Instagram), vínculo opcional con una meta de ahorro | `wishlist_items` |
| Enlaces | Cualquier nota, tarea o deseo admite enlaces con vista previa | `links` (polimórfica: `owner_type`, `owner_id`, `url`, `title`, `source`) |

Los datos de dinero son sensibles: mismas reglas que el resto (RLS, nunca a un proveedor de IA sin confirmación).

## Diseño definitivo (aprobado por Paula el 2026-12-28)

Prototipo navegable y PDF `bloom-estilos.pdf`; imágenes en `pantallas/`. Referencia de origen: notas de Apple.

**Carácter.** Sobrio y caro: mucho blanco, texto y cifras, casi sin adornos. Todo objetivo: sin frases explicativas ni motivacionales, sin emojis en la interfaz (el contenido que escribe cada persona puede llevarlos).

**Tipografía.** Fuente del sistema (SF Pro en iOS). Título 26 negrita con barra gris a la izquierda; texto 15; secundario 12–13; cabeceras de sección en monoespaciada 13 sobre barra gris; cifras tabulares.

**Color base (tema claro).** Fondo `#FFFFFF`, superficie `#F0F0F2`, línea `#ECECEE`, tinta `#1C1C1E`, secundario `#8A8A8E`, gris de apoyo `#C8C8CD`. Botón principal y día seleccionado en tinta sobre blanco.

**Temas elegibles por cada persona** (preferencia de cuenta, cambiable en cualquier momento). Cada tema define: acento suave, acento fuerte, segundo suave, segundo fuerte, color de enlace y, en los oscuros, fondo, superficie, línea y botón.

| Tema | Acento suave | Acento fuerte | Segundo suave | Segundo fuerte | Enlace | Fondo |
|---|---|---|---|---|---|---|
| Rosa y mantequilla (Paula) | `#FBE9EC` | `#EBA9B7` | `#FBF5DD` | `#EBD58A` | `#B5788A` | blanco |
| Lavanda y niebla | `#EEEAF8` | `#B9ACE0` | `#E8EEF6` | `#A9BEDD` | `#7E6FB0` | blanco |
| Salvia y arena | `#E8EFE6` | `#A9C2A3` | `#F4EEE2` | `#D9C39A` | `#6F8A69` | blanco |
| Cielo y melocotón | `#E6F0F8` | `#9CC0DE` | `#FBEADF` | `#EDB995` | `#5F8DB3` | blanco |
| Coral y crema | `#FCE6E1` | `#F0998A` | `#FBF3E2` | `#E8CF9A` | `#C96A5A` | blanco |
| Menta y lila | `#E2F3EE` | `#8FCDB9` | `#EEE8F7` | `#BBA9E0` | `#4E9C86` | blanco |
| Arena y cacao | `#F3EBDF` | `#C9A77E` | `#EFE6E1` | `#B08D7A` | `#8A6748` | blanco |
| Marino y hueso | `#E3E8F2` | `#3B4F7A` | `#F3EFE6` | `#C9BFA6` | `#2F426B` | blanco |
| Burdeos y rosa | `#F6E3E6` | `#8C2F45` | `#FBEFEF` | `#E0A9B3` | `#8C2F45` | blanco |
| Grafito | `#ECECEE` | `#A8A8AE` | `#F4F4F5` | `#C9C9CE` | `#6B6B70` | blanco |
| Rojo y negro | `#3A1216` | `#E5383B` | `#2A2A2D` | `#B0B0B5` | `#FF5A5F` | `#0E0E0F` |
| Negro y oro | `#2E2710` | `#D4AF37` | `#242424` | `#8A8A8A` | `#E3C155` | `#0C0C0C` |
| Medianoche | `#1B2A52` | `#5B8DEF` | `#1F2740` | `#8FA3C8` | `#7FA6F5` | `#0D1320` |
| Bosque | `#1E3A2C` | `#4FAE7E` | `#2A2A1F` | `#C9B36A` | `#6FC79A` | `#0F1512` |
| Carbón y naranja | `#3A2412` | `#FF7A1A` | `#262626` | `#9A9A9A` | `#FF9547` | `#121212` |
| Negro puro | `#2A2A2A` | `#FFFFFF` | `#1E1E1E` | `#8E8E93` | `#FFFFFF` | `#000000` |

Además «Color propio» (selector libre; pendiente de diseñar). Los contrastes de cada tema se comprobarán contra WCAG AA al implementarlos; los valores pueden ajustarse por ese motivo.

**Navegación.** Pestañas Hoy · Agenda · Entreno · Comidas · Más, en barra inferior de píldora solo con texto. Arriba, botones redondos de volver, compartir y más. Nombres neutros: Notas, Objetivos, Hábitos, Ahorros y gastos, Wishlist, Recetas, Menú semanal, Lista de la compra.

**Listas.** Sin tarjetas ni fichas grandes de color. Filas sin líneas, círculo fino a la izquierda; hecho = círculo relleno del acento suave con borde del acento fuerte y tic. Dato secundario a la derecha.

**Entreno.** La pantalla principal es la semana (lunes a domingo) con el entreno de cada día, su duración y un tic al completarlo, más el contador «n de m». La sesión activa muestra solo ejercicio, series (kg, reps, RIR, hecho), una línea de referencia (anterior, récord, objetivo) y la barra de descanso. Sin figura corporal (probada y descartada).

**Agenda.** Día, semana y mes. Semana con bloques translúcidos y filo de color. Tipos de evento ya configurados con letra y color fijos (Trabajo T, Clase C, Examen E, Médico M, Fiesta F, Viaje V, Cita Q, Otro +); al crear un evento se elige el tipo y aparecen solo sus campos; el color se cambia entre siete muestras.

**Pendiente de detalle:** selector de «Color propio», letra del tipo dentro de los bloques semanales, recuadros de foto del recetario (Paula no ha dicho si los quiere), nombre e icono definitivos.

## Diseños descartados

Bloom diary, iPhone, Paper, Aesthetic, Color pop y las versiones anteriores de «Notas» (con emojis, fichas de color, verde y azul). Siguen en el prototipo solo como historial.

## Componentes

Fila de lista (con/sin check), check circular o cuadrado, tira semanal, control segmentado, nota destacada, barra de progreso, botón principal fijo abajo (uno por pantalla), enlace de texto, tarjeta de enlace, barra de descanso, aviso con «Deshacer», barra de pestañas, hueco de foto.

## Cambios respecto al manual (y por qué)

1. Listas antes que tarjetas: los bloques de color grandes pasan a filas con punto de color.
2. Un botón principal, siempre abajo, al alcance del pulgar.
3. Sesión de entreno: series rellenas con la última vez y «Última vez» debajo; marcar arranca el descanso como barra fija.
4. Cambio de planes con antes → después por elemento, desmarcable, y «Deshacer».
5. Año deportivo: rejilla deslizable en horizontal (53 semanas no caben legibles en un iPhone).
6. Un color = un significado (en el manual el azul era «superior» y «natación»).
7. Sin etiquetas en mayúsculas sobre los títulos, salvo la fecha en Hoy.
8. La inteligencia queda detrás: «¿Cambian tus planes?» es una fila de Hoy.

## Pantallas del prototipo (26)

Hoy, Tarea, Cambio de planes, Agenda día/semana/mes, Mis entrenos, Sesión activa, Entreno terminado, Historial mes, Año deportivo, Calistenia, Mi alimentación, Menú semanal, Recetario, Receta, Lista de la compra, Modo cocina, Mi vida, Mi libretita, Nota, Objetivos, Hábitos y bienestar, Ahorros y gastos, Wishlist, Hoy en oscuro.
