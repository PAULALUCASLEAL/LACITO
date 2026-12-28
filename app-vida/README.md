# Paula Life OS

Aplicación móvil personal que centraliza agenda, entrenamiento, nutrición, cocina, objetivos y hábitos, con módulos interconectados y un historial pensado para durar muchos años.

> «Paula Life OS» es un nombre de trabajo. El nombre y la identidad visual definitivos se deciden con Paula.

## Estado actual

**Fase 0 — Análisis y arquitectura (pendiente de revisión).**
Todavía no hay código de aplicación. No se empieza a implementar hasta que:

1. Paula haya revisado la arquitectura y respondido a las [decisiones pendientes](docs/14-decisiones-pendientes.md).
2. Se haya definido conjuntamente la estética.

## Documentación

| # | Documento | Contenido |
|---|-----------|-----------|
| 1 | [Interpretación del producto](docs/01-interpretacion-producto.md) | Qué es, principios, ambigüedades y contradicciones detectadas |
| 2 | [Arquitectura](docs/02-arquitectura.md) | Capas, estructura del proyecto, motor de propuestas |
| 3 | [Stack tecnológico](docs/03-stack-tecnologico.md) | Tecnologías recomendadas y justificación |
| 4 | [Módulos y dependencias](docs/04-modulos-y-dependencias.md) | Mapa de los 18 módulos y cómo se conectan |
| 5 | [Inventario de pantallas](docs/05-inventario-pantallas.md) | Todas las pantallas por módulo y fase |
| 6 | [Flujos de usuario](docs/06-flujos-usuario.md) | Flujos principales paso a paso |
| 7 | [Modelo de datos](docs/07-modelo-datos.md) | Tablas, relaciones, índices, versionado |
| 8 | [Estrategia offline](docs/08-estrategia-offline.md) | Sincronización, conflictos, copias de seguridad |
| 9 | [Seguridad y privacidad](docs/09-seguridad-privacidad.md) | Autenticación, RLS, datos sensibles, IA |
| 10 | [Roadmap](docs/10-roadmap.md) | Fases, entregables y criterios de salida |
| 11 | [Riesgos](docs/11-riesgos.md) | Riesgos y dificultades técnicas con mitigación |
| 12 | [Servicios externos](docs/12-servicios-externos.md) | Qué funcionalidades dependen de terceros |
| 13 | [Costes](docs/13-costes.md) | Costes posibles por escenario |
| 14 | [Decisiones pendientes](docs/14-decisiones-pendientes.md) | Lo que Paula tiene que decidir |
| 15 | [Propuesta de MVP](docs/15-mvp.md) | Primera versión útil en el día a día |
| — | [Datos iniciales](docs/anexos/datos-iniciales.md) | Perfil, rutina, recetas y objetivos proporcionados por Paula |
| — | [ADR](docs/adr/README.md) | Registro de decisiones arquitectónicas |

Las instrucciones permanentes para el desarrollo están en [CLAUDE.md](CLAUDE.md).

- [16 · Sistema de diseño e interfaz](docs/16-sistema-de-diseno.md) — 5 diseños propuestos, tokens, módulos nuevos (libretita, ahorros, wishlist).

## Ver la app en tu Mac

Hace falta [Node.js](https://nodejs.org) (versión 20 o superior) y Git.

```bash
git clone https://github.com/paulalucasleal/lacito.git
```

```bash
cd lacito
```

```bash
git checkout claude/laughing-sagan-boav2b
```

```bash
cd app-vida
```

```bash
npm install
```

```bash
npx expo start --web
```

Se abre en `http://localhost:8081`. Para verla con tamaño de móvil, en Chrome: Ver → Opciones para desarrolladores → Herramientas para desarrolladores, y el icono de móvil.

Para verla en el simulador de iPhone (con Xcode instalado), en lugar del último paso:

```bash
npx expo start --ios
```

Los datos se guardan en el propio navegador o simulador; cada uno empieza vacío.
