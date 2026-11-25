# Taxitel — Aplicativo Web de Capacitación para Conductores

Aplicación web SPA (Angular `22.3.0`, Zoneless, SCSS y Vitest) diseñada para capacitar a los conductores de **Taxitel** en el uso operativo de la aplicación móvil mediante dos modos complementarios:

- **Modo Capacitación:** recorrido paso a paso sobre las capturas originales de los cuatro manuales PDF (`4` módulos, `19` procedimientos, `41` pasos).
- **Modo Exploración (Simulador H-E2):** interfaz móvil reconstruida en Angular/SCSS gobernada por una máquina de estados discreta (`31` estados y `70` transiciones), misiones guiadas e indicador explícito de comportamientos inferidos o pendientes de validación.

## Documentación de arquitectura y progreso

- Arquitectura vigente (`v2.3`): [`docs/ARQUITECTURA_BASE.md`](docs/ARQUITECTURA_BASE.md)
- Seguimiento por fases y puertas: [`docs/PROGRESO.md`](docs/PROGRESO.md)
- Respaldo histórico (`v1.1`): [`docs/historial/ARQUITECTURA_BASE_v1.1.md`](docs/historial/ARQUITECTURA_BASE_v1.1.md)

## Comandos locales

- Servidor de desarrollo: `npm start`
- Build de producción (`dist/taxitel-capacitacion/browser`): `npm run build`
- Pruebas unitarias (Vitest vía `@angular/build:unit-test`): `npx ng test --watch=false`
- Verificación aislada de herramientas PDF (`tools/pdf-extract/`): `npm --prefix tools/pdf-extract test`

## Gobernanza, privacidad y despliegue

- **`DA-32` (Implementación local por fases):** autorizada para ejecución local deteniéndose en cada Puerta de Validación (`P0` a `P8`).
- **`DA-03` (Control de acceso obligatorio antes de publicar):** todo despliegue externo permanece **bloqueado** hasta la autorización del Responsable Técnico. Antes de compartir cualquier URL externa con las capturas originales no anonimizadas es obligatorio proteger el sitio con **Cloudflare Access (Zero Trust)** o autenticación equivalente (`robots.txt` y `meta noindex` son solo medidas anti-indexación complementarias).
- **`DA-08` (Fuentes PDF):** los cuatro PDF originales permanecen locales y excluidos de Git en `.gitignore` (`content-source/pdf/`).
- **`DA-26` (Datos personales):** las capturas originales contienen datos reales; el simulador soportará el flag `useAnonymizedNamesInSimulator` según la política definida por el Responsable Técnico.
