# Política de Anonimización Determinista de Imágenes (`DA-26` / `CA-01`)

Este documento describe las reglas aplicadas en `tools/pdf-extract/anonymization.rules.mjs` y `tools/pdf-extract/optimize.mjs` para cumplir con la **Opción B (`DA-26`, aprobada el 2026-11-26)**.

## 1. Principios de tratamiento

1. **Integridad de fuentes y maestras:** los 4 PDF originales y las 61 maestras PNG en `content-source/parte1..4/masters/` se conservan **intactos** sin alterar sus píxeles.
2. **Aislamiento de versiones:** todo `content-source/` y los archivos `.webp` generados en `public/content/parte1..4/img/` permanecen excluidos de Git mediante `.gitignore`.
3. **Anonimización determinista en memoria:** `optimize.mjs` verifica primero el SHA-256 de cada maestra PNG, aplica con `sharp` rectángulos/insignias opacas sobre coordenadas verificadas visualmente en rejilla de píxeles y posteriormente codifica el resultado a `.webp` (`< 200 KB`, `< 300 KB` en láminas compuestas).
4. **Conservación pedagógica:** se preservan los controles de interfaz, botones, flechas/recuadros didácticos del manual, precios, estrellas, tablas de claves/zonas genéricas y normas de conducta.
5. **Control de acceso en despliegue (`DA-03`):** la anonimización de capturas **no sustituye** a Cloudflare Access (Zero Trust), que sigue siendo obligatorio antes de publicar o compartir cualquier URL externa.

## 2. Categorías de datos anonimizados

| Categoría | Qué se cubre | Reemplazo aplicado en WebP |
|---|---|---|
| `nombre` | Nombres completos/parciales de conductor o pasajeros y código de unidad real | `CONDUCTOR DEMO X13`, `PASAJERO DEMO`, `PASAJERO DEMO 1/2` |
| `fotografia` | Fotografías de perfil de pasajero en pantallas de viaje y calificación | Insignia circular `PD` |
| `iniciales` | Iniciales vinculadas a pasajeros reales (`CP`, `MG`, `AU`) | `PD` / `P1 P2` |
| `placa` | Placa vehicular y modelo de unidad identificable | `VEHÍCULO DEMO · ABC-123` |
| `direccion` | Direcciones y referencias de recojo/destino específicas en Parte 3–4 y mapa | En Parte 1–2 se conservan los lugares de ejemplo de los PDF (`Semirural Pachacutec`, `Junín Mz.5 - Lt.1`, `Aeropuerto de Arequipa`, `Gremcor`, `Notaría Caballero`, etc., autorización del `2026-11-27`); en Parte 3–4 se mantiene `ORIGEN DEMO`, `DESTINO DEMO`, `[ ZONA DEMO ]` |
| `distancia` | Ajuste didáctico en las 3 capturas del viaje de ejemplo (Parte 2) | Reemplaza `0 mtrs.`, `30 mtrs.` y `10 mtrs.` por `75 mtrs.` (autorización del `2026-11-27`) |
| `zona` | Encabezados con zona operativa en capturas de menú (Parte 3) | `ZONA DEMO` (en Parte 1–2 se conserva `SEMIRURAL PACHACUTEC` por autorización del `2026-11-27`) |
| `empresa` | Razones sociales en formulario, resumen y cobro de vales | `EMPRESA DEMO` |
| `mensajes` | Historial de mensajes operativos reales de la central | `MENSAJE OPERATIVO DEMO 1..5`, `AVISO DE CENTRAL DEMO` |
| `mapa` | Nombres de vías privadas/comercios identificables en capturas de mapa | Bloques neutros sobre etiquetas sin tapar marcadores |
| `dispositivo` | Aplicaciones personales y operadora en el escritorio móvil (`P1·2`) | Marco azul sólido conservando visible el ícono `Conductor` |

## 3. Cobertura de las 61 capturas maestras

- **Capturas sin datos sensibles ni redacciones (`clean`, 24 capturas):** portadas/logos (`p1-pg01`, `p2-pg01`, `p3-pg01`), estados y modales genéricos (`p1-pg03`, `p1-pg04*`, `p1-pg05`, `p1-pg07`, `p1-pg08`, `p1-pg10`, `p1-pg11-no-disp-chat`, `p1-pg12*`, `p1-pg13`, `p2-pg02`), capturas de lugares autorizados en Parte 1 (`p1-pg06-lista-viajes`, `p1-pg09-calle-en-curso`), panel público AQP (`p3-pg05-llegadas`), tablas genéricas de `Claves`/`Zonas` (`p3-pg07*`), portada `Normas` (`p3-pg08`), `Pagos y recargas` (`p3-pg09-pagos-recargas`), `Cobrar vales` vacío (`p3-pg10-cobrar-vacio`) y ejemplo genérico de `Nota adicional` (`p4-pg05-nota-adicional`).
- **Capturas con máscara/ajuste (`anonymized`, 37 capturas):** todas las capturas que conservan anonimización de personas, fotografías (`PD`), iniciales, placas, empresas, mensajes reales de despacho, etiquetas privadas de mapa, escritorio del dispositivo o el ajuste didáctico `75 mtrs.` en las 3 capturas del viaje de ejemplo de Parte 2 (`p2-pg04-distancias`, `p2-pg05-oferta-card`, `p2-pg05-datos-servicio`).
- **Capturas detenidas (`needs-review`):** `0` (verificado visualmente en `content-source/review/derived-png/` y `content-source/review/index.html`).
