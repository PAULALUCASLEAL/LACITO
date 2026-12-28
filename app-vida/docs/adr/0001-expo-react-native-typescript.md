# 0001 — Expo + React Native + TypeScript

- Estado: Propuesta
- Fecha: 2026-12-28

## Contexto
App móvil personal, de larga vida, con uso intensivo sin conexión. Una sola persona la usa y el equipo de desarrollo es mínimo. No se sabe aún si el teléfono es iPhone o Android, y puede cambiar con los años.

## Decisión
React Native con Expo (development build), TypeScript estricto y Expo Router.

## Alternativas consideradas
- **Nativo (Swift / Kotlin):** mejor integración, pero duplica el trabajo y ata a una plataforma.
- **Flutter:** válido; no comparte lenguaje con el backend ni aporta ventaja decisiva aquí.
- **PWA:** sin garantías suficientes de almacenamiento local, notificaciones ni pantalla activa.

## Consecuencias
- Una base de código para ambas plataformas.
- Hace falta development build (no basta Expo Go) para notificaciones completas e integración de salud.
- Hay que actualizar el SDK de Expo aproximadamente una vez al año.
