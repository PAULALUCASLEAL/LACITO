# Registro de decisiones arquitectónicas (ADR)

Cada decisión relevante se documenta en un archivo numerado. Un ADR aceptado no se reescribe: si la decisión cambia, se crea uno nuevo que lo sustituye.

**Estados:** Propuesta · Aceptada · Sustituida · Rechazada.

Todos los ADR iniciales están en estado **Propuesta** hasta que Paula revise la Fase 0.

| # | Decisión | Estado |
|---|----------|--------|
| [0001](0001-expo-react-native-typescript.md) | Expo + React Native + TypeScript | Propuesta |
| [0002](0002-sqlite-local-fuente-de-verdad.md) | SQLite local como fuente de verdad de la interfaz; Supabase como copia duradera | Propuesta |
| [0003](0003-sincronizacion.md) | Sincronización propia con cola de cambios y «última escritura gana» | Propuesta |
| [0004](0004-dominio-determinista-ia-via-herramientas.md) | Dominio determinista; IA solo mediante herramientas en backend | Propuesta |
| [0005](0005-motor-de-propuestas.md) | Motor único de propuestas con vista previa y confirmación | Propuesta |
| [0006](0006-versionado-e-instantaneas.md) | Versionado de rutinas y recetas; instantáneas en el historial | Propuesta |
| [0007](0007-fuentes-nutricionales.md) | Datos nutricionales curados con fuente explícita | Propuesta |
| [0008](0008-app-multiusuaria.md) | La app pasa de una sola usuaria a varias personas | Aceptada |

## Plantilla

```
# NNNN — Título
- Estado:
- Fecha:
## Contexto
## Decisión
## Alternativas consideradas
## Consecuencias
```
