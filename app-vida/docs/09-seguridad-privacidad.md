# 9. Estrategia de seguridad y privacidad

## Qué se protege

Datos personales de una sola persona, parte de ellos sensibles: salud y bienestar (sueño, molestias, ciclo menstrual), cuerpo (peso, fotos de progreso), alimentación, horarios y ubicaciones habituales.

Amenazas realistas: pérdida o robo del teléfono, acceso indebido a la cuenta en la nube, filtración de claves, envío no deseado de datos a terceros (IA, analítica) y pérdida de datos.

## Autenticación

- Supabase Auth. Método a decidir (ver decisiones pendientes): enlace/código por correo, o inicio con Apple/Google.
- Verificación en dos pasos activable.
- Tokens de sesión guardados en el almacén seguro del sistema (`expo-secure-store`: Keychain / Keystore), nunca en almacenamiento plano.
- Bloqueo local opcional con biometría o código al abrir la app, y siempre para las secciones sensibles si se activa.
- Registro público desactivado en el proyecto de Supabase: la cuenta de Paula se crea una vez y no se admiten altas nuevas.

## Control de acceso

- **RLS en todas las tablas**, política por `user_id = auth.uid()`. Sin RLS, la clave pública permitiría leerlo todo; por eso se comprueba en pruebas automáticas que ninguna tabla queda sin política.
- La clave `service_role` de Supabase solo existe en el servidor (Edge Functions y tareas de copia). Nunca en la app ni en el repositorio.
- Almacenamiento de archivos en *buckets* privados; acceso por URL firmada de corta duración.

## Secretos

| Secreto | Dónde vive |
|---------|-----------|
| Clave de la API de IA | Secretos de Edge Functions |
| `service_role` de Supabase | Secretos de servidor / CI |
| Credenciales de compilación y firma | EAS / secretos de GitHub Actions |
| URL y clave `anon` de Supabase | En la app (son públicas por diseño; RLS es la barrera) |

Reglas: nada de secretos en el repositorio ni en el historial de git; archivo `.env.example` sin valores; detección de secretos en CI.

## Cifrado

- **En tránsito:** HTTPS/TLS en toda comunicación.
- **En reposo en la nube:** cifrado de disco del proveedor.
- **En reposo en el teléfono:** cifrado del sistema operativo, activo cuando el teléfono tiene bloqueo de pantalla.
- **Opcional:** cifrado de la base de datos local (SQLCipher) y cifrado en el cliente de los campos más sensibles antes de subirlos. Añade complejidad y un riesgo real: si se pierde la clave, se pierden esos datos. Se recomienda solo para ciclo y fotos, o resolverlo con «no sincronizar» (ver abajo).

## Datos especialmente sensibles

| Dato | Por defecto | Opciones |
|------|-------------|----------|
| Ciclo menstrual | **Desactivado** | Al activar: solo en el teléfono, o sincronizado |
| Fotos de progreso | **Desactivadas** | Solo en el teléfono, o en almacenamiento privado; nunca en la galería del sistema |
| Notas de molestias y bienestar | Activas, sincronizadas | Excluidas del asistente por defecto |
| Peso corporal | Activo, sincronizado | Ocultable en pantallas de resumen |

Lo que se guarda «solo en el teléfono» depende de la exportación manual para no perderse; la app lo advierte al elegirlo.

## Inteligencia artificial

- **Consentimiento explícito** antes de la primera consulta, explicando qué proveedor recibe los datos y para qué.
- **Interruptores por categoría**: agenda, entrenamiento, alimentación, objetivos, recuperación, ciclo. Los dos últimos, desactivados por defecto.
- **Mínimo necesario:** no se envía la base de datos; el modelo pide datos concretos mediante herramientas y solo recibe lo que la herramienta devuelve.
- **Transparencia:** cada respuesta permite ver qué datos se consultaron.
- **Sin entrenamiento con sus datos:** usar la API con condiciones que excluyan el uso de los datos para entrenar modelos, y verificarlo al contratar.
- **Sin retención propia:** la Edge Function no guarda conversaciones; el historial vive en el teléfono (y sincronizado solo si Paula quiere).
- **Protección frente a instrucciones incrustadas:** los textos procedentes de datos (notas, títulos de eventos, calendarios externos) se tratan como datos, no como órdenes. El modelo solo puede producir propuestas del catálogo cerrado, y toda propuesta relevante requiere confirmación.
- **Límites de uso** en el servidor para evitar gastos inesperados.

## Integraciones externas

- Permisos pedidos en el momento de uso, con explicación previa, y solo los imprescindibles (calendario en lectura; salud en lectura de pasos).
- Cada integración se puede desconectar desde Ajustes, con opción de borrar lo importado.
- Sin SDK de analítica ni publicidad. Informes de fallos externos: opcional, desactivado por defecto y sin datos personales.

## Derechos sobre los datos

- **Exportación completa** en formato abierto desde la app.
- **Eliminación de cuenta:** borra los datos del servidor (base de datos y archivos) y los locales, con doble confirmación y exportación previa ofrecida. Es el único caso de borrado físico.
- **Auditoría:** `audit_logs` registra cambios hechos por el asistente y por procesos automáticos.

## Marco legal

Uso estrictamente personal: en principio queda fuera del ámbito del RGPD por la exención doméstica. Aun así se aplican sus principios (minimización, consentimiento, portabilidad, supresión) y se elige región europea para los datos. Si la app llegara a distribuirse a más personas, harían falta política de privacidad, base legal para datos de salud y contratos de encargo de tratamiento. *Esto es una orientación técnica, no asesoramiento jurídico.*

## Seguridad en el desarrollo

- Revisión automática de dependencias y de secretos en CI.
- Pruebas de políticas RLS (un usuario no puede leer filas de otro; un anónimo no puede leer nada).
- Validación de toda entrada externa: importaciones, calendarios, respuestas del modelo.
- Compilaciones de producción sin registros con datos personales.
