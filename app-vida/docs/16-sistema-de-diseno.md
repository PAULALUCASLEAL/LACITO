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

## Estilo elegido por Paula como dirección: «Notas»

Referencias: 12 capturas de Notas y Recordatorios de Apple «aesthetic». PDF con todos los estilos: `bloom-estilos.pdf`.

- Letra redondeada del sistema (SF Pro Rounded), títulos en minúscula y negrita con barra gris a la izquierda.
- Barra de emojis bajo cada título (rosa `#FBE1E5`) y cabeceras de sección en barra gris `#EDEDEF` con letra monoespaciada en minúscula.
- Listas sin líneas, círculos finos; hecho = círculo rosa `#E9A9B5` con check blanco.
- «Mi vida» como rejilla de fichas tipo Recordatorios (emoji, contador, nombre).
- Fondo blanco `#FFFFFF`, tinta `#2B2B2D`, secundario `#8A8A8E`, acento texto `#C7798A`. Oscuro: negro `#000000`, barras `#2C2C2E`, tinta `#F2F2F7`.
- Emojis de Apple activados; Paula los elige.
- Revisión posterior de Paula: solo versión blanca; paleta limitada a gris `#F0F0F2`, rosa muy pastel `#FBE9EC` y amarillo muy pastel `#FBF5DD`; hecho = círculo rosa `#F8D5DB`; sin fichas grandes de color en «Mi vida» (lista normal); barra inferior en píldora solo con texto, sin iconos; letra del sistema sin redondear. Figura corporal en Entreno: probada y descartada por Paula.
- Colores configurables por cada persona (petición de Paula): pantalla «Colores» con combinaciones ya hechas, claras (Rosa y mantequilla —la de Paula—, Lavanda y niebla, Salvia y arena, Cielo y melocotón, Coral y crema, Menta y lila, Arena y cacao, Marino y hueso, Burdeos y rosa, Grafito) y oscuras (Rojo y negro, Negro y oro, Medianoche, Bosque, Carbón y naranja, Negro puro), más «Color propio». Se cambia en cualquier momento. Implica que el tema es un dato de preferencias de usuaria (`user_settings.theme`), no un valor fijo del código.
- Nombres neutros y generales en toda la app (sin «My little…», «Mi libretita», etc.): Hoy · Agenda · Entreno · Comidas · Más; Notas, Objetivos, Hábitos, Ahorros y gastos, Wishlist, Recetas, Menú semanal, Lista de la compra.
- Agenda: tipos de evento ya configurados, cada uno con letra y color fijos (Trabajo T, Clase C, Examen E, Médico M, Fiesta F, Viaje V, Cita Q, Otro +). Al crear un evento se elige el tipo y aparecen solo sus campos (p. ej. Examen: fecha, hora, asignatura, aula, aviso; Médico: consulta, centro, aviso; Viaje: salida, vuelta, destino). El color del tipo se cambia con un toque entre 7 muestras. Tablas previstas: `event_types` (name, letter, color, fields) y `events.type_id`.
- Nota de alcance: «cada persona» apunta a varias usuarias; el planteamiento inicial era una sola. Pendiente de confirmar con Paula (afecta a registro, onboarding y publicación).
- Tono objetivo (petición de Paula): sin frases explicativas ni motivacionales en pantalla; solo datos (nombre, hora, duración, cifras). Entreno muestra la semana día a día y cada entreno hecho queda con su tic; la sesión activa solo enseña ejercicio, series y una línea de referencia (anterior, récord, objetivo).
- Última revisión de Paula: tamaños más compactos (título 26, texto 15); agenda semanal con bloques translúcidos y filo de color; acabado sobrio «de lujo»: botón principal y día seleccionado en negro tinta `#1C1C1E`, más aire, sin barra de emojis. En la maqueta los emojis están desactivados porque fuera de Apple no se ven como los de iPhone; en la app real serían los nativos y Paula decide si se usan.

## Los 5 diseños anteriores (descartados salvo que Paula diga lo contrario)

Mismas pantallas y comportamiento; cambia el carácter.

| # | Nombre | Carácter | Fondo | Selección | Botón | Acento | Forma |
|---|---|---|---|---|---|---|---|
| 1 | Bloom diary | El manual de Paula, afinado | `#FAF9F6` | `#EBCDD3` | `#EBCDD3` / tinta | `#815060` | radios 14–18, círculos |
| 2 | iPhone | Tal cual una app de Apple: listas agrupadas blancas sobre gris, título 34, casi sin color | `#F2F2F7` | `#E3E3E8` | `#1C1C1E` / blanco | `#007AFF` (solo enlaces) | radios 12–14, checks negros |
| 3 | Paper | Estilo Notion: blanco, serifa, tinta | `#FFFFFF` | `#EFEDE9` | `#252525` / blanco | `#252525` | radios 6–8, casillas cuadradas |
| 4 | Aesthetic | Beige de un solo tono, títulos en cursiva y minúscula | `#F5F1EA` | `#E6DED2` | contorno `#3B3530` | `#3B3530` | botón píldora con contorno |
| 5 | Color pop | Cada fila es una ficha pastel, letra redondeada gruesa | `#FFFDF9` | `#F6C9D3` | `#F2A9B9` / tinta | `#B0566B` | radios 18–22 |

En los diseños 2, 3 y 4 las categorías se dibujan en tonos neutros (sin color).

## Tokens comunes

- Tinta `#252525`, texto secundario `#6B645F`, línea `#E4DFD8`, superficie `#F0EDE7`, check hecho `#C5CEB7` con borde `#7E8E6C`.
- Oscuro: fondo `#1E1C1B`, superficie `#2B2826`, tinta `#F4F1EC`, secundario `#B8B0A9`, línea `#3A3633`.
- Colores de categoría (un único significado en toda la app): Glúteo `#C79DA6`, Pierna `#EBCDD3`, Superior `#A9C3D6`, Cardio `#A8B894`, Movilidad `#E2CF8F`, Clases y estudio `#B9CEDD`, Trabajo `#B9ADA3`, Comidas `#B7C4A3`, Cocina `#E9D9A0`. El color nunca es la única señal.
- Tipografía: SF Pro del sistema con Dynamic Type. Título 31/bold, sección 20/bold, fila 16/semibold, cuerpo 16–17, metadatos 13 con cifras tabulares.
- Espaciado 4 · 8 · 12 · 16 · 24 · 32. Área táctil mínima 44 pt.
- Iconos: SF Symbols en la app. Emojis: nativos de Apple, opcionales y elegidos por Paula por nota, hábito y categoría (en el prototipo van apagados porque cada dispositivo pinta los suyos).
- Fotos: solo de Paula o con derechos comprobados; en el prototipo son huecos «Tu foto».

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
