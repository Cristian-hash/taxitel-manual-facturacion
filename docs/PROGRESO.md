# TAXITEL — Progreso del Proyecto

> **Última actualización:** 2026-11-30 (Ejecución 14 — Optimización **Mobile First (Enmienda `CA-02`)** en Pasos 11–12, Inicio/Menú, motor visual y `tour/`: `23` archivos / `65` tests en verde y Chrome verificado en `320–1280 px`; **Puerta `P4`** aprobada y **Fase 5 no iniciada**)

---

## 1. Estado General del Proyecto

| Campo | Valor actual verificado (2026-11-30) |
|---|---|
| **Fase actual** | **Fase 4 cerrada (`T4.1`–`T4.3` + Enmienda Mobile First `CA-02`) — ✅ Puerta `P4` aprobada el 2026-11-26** |
| **Sub-fase** | Optimización **Mobile First (90 % celulares `320–430 px`)** sobre Pasos 11–12 (`p1-s11`, `p1-s12`), Inicio/Menú/Catálogo (`HomeComponent`, `ShellComponent`, `ModuleListComponent`), `PhoneFrameComponent` adaptativo sin doble bisel en `< 768 px`, selector por pestañas con auto-avance en `CaptureStageComponent`, captura limpia ampliada sin botón zoom ni etiquetas flotantes, hoja compacta del paso a paso y soporte `visualViewport` (`23` archivos / `65` tests en verde) |
| **Versión de arquitectura vigente** | **`v2.3` + Enmiendas `CA-01` y `CA-02`** ([`docs/ARQUITECTURA_BASE.md`](ARQUITECTURA_BASE.md) y [`docs/ANONIMIZACION_IMAGENES.md`](ANONIMIZACION_IMAGENES.md)) |
| **Respaldo histórico verificado** | **`v1.1`** ([`docs/historial/ARQUITECTURA_BASE_v1.1.md`](historial/ARQUITECTURA_BASE_v1.1.md) — 72 092 bytes, SHA-256: `3A64425F081C65417231832B66E6E66AD524F4D33308FB354A698EBB9FFBAE56`) |
| **Estado del proyecto** | ✅ **PUERTA `P4` APROBADA — En espera de autorización explícita para iniciar Fase 5 (`T5.1`–`T5.3`)** |
| **Estado de aprobación** | ✅ **`DA-32` y `DA-26` (Opción B) autorizadas** (`useAnonymizedNamesInSimulator = true`, `content-source/` y `.webp` excluidos de Git; `Cloudflare Access / DA-03` sigue obligatorio antes de publicar) |
| **Arquitecto y Planificador actual** | **Gemini 4 Neon** (sobre arquitectura base v2.1–v2.2 de Gemini 4 Argon y v1.0–v2.0 de Claude Opus) |
| **Ejecutor actual** | **Gemini 4 Hydrogen** |

---

## 2. Estado de Análisis de los Cuatro Documentos PDF (51 Páginas)

Los cuatro PDF originales fueron verificados física, visual y estructuralmente (texto, páginas renderizadas y objetos de imagen incrustados):

| Documento | Archivo en `.user_uploaded` | Páginas | Bytes | SHA-256 verificado | Objetos de imagen | Estado de análisis | Hallazgos principales |
|---|---|---:|---:|---|---:|---|---|
| **PARTE 1** (`PARTE_1.pdf`) | `media_1795206377310_cea06a59.pdf` | **13** | 851 462 | `b5ffc1b4e34c5516fbd6373f0231f16cf83d2246a4fd27bd9fece9a259fe8a6d` | **17** (16 de app + 1 logo; `P1·2` tiene 2 capas) | ✅ **100 % Completado y re-contrastado** | Ingreso por ícono `Conductor`, estado `NO DISPONIBLE`, diálogo `Cambiar estado` (`Disponible` / `Servicio de Calle`), flujo completo de servicio de calle (`Iniciar` → `FINALIZAR` → precio sugerido `S/ 6.50` → `COMPLETAR SERVICIO` → confirmación `P1·13`), `Mensajes` (`💬`) y alerta de emergencia (`⚠`). |
| **PARTE 2** (`Parte_2_ok.pdf`) | `media_1795206377310_188e6014.pdf` | **12** | 732 858 | `6247462bd701a90700f52284c88924fbdca3fcf2fbca3da5bc7649253b684e23` | **18** (`P2·4` es lámina aplanada; `P2·12` tiene 3 capas; `P2·3 ≡ P1·6`) | ✅ **100 % Completado** | Lista de viajes en `Disponible`, regla de las 2 distancias (`PUNTO IMPORTANTE`, `P2·4`), negociación con `−` y `+` en `Datos del servicio` (`S/ 21.50`) + `ACEPTAR`, espera de respuesta del cliente (`Conductores en cotización 1`), etapas `EN SITIO` → `INICIAR SERVICIO` (con el diamante) → `FINALIZAR`, y barra de servicio (`A50` = emergencia, `Chat Base` = chat operadora, `Información` = `Cancelar viaje ✕`). |
| **PARTE 3** (`PARTE_3_ok.pdf`) | `media_1795206377486_3a325359.pdf` | **20** | 1 480 035 | `9181beaf44ca8033e9bdd9779296a89fb88c61b185aff518efc7b4c872cc6535` | **29** (`P3·2–5` y `P3·20` son páginas aplanadas; `P3·14` tiene 0; `P3·10–11` tienen parche superpuesto) | ✅ **100 % Completado** | Menú hamburguesa (`☰`, versión `5.1.1`, `SALDO ACTUAL: S/ 480.75`), `Perfil`, `Historial` (switch `Sólo Vales` y calendario `Desde`/`Hasta`), `Llegadas` (vuelos AQP en vivo), `Informes` (`1. Claves` con tablas de claves y zonas; `2. Normas de Conducta` con buscador y filtros), `Recargas` (`Pagos y recargas` → `Cobrar vales`, ventana móvil de 7 días, > 50 viajes para `Comisión 2%`, `RECARGA EXITOSA`) y switch `Desactivar/Activar Modo Nocturno`. Además, `P3·14–19` repite íntegramente `PARTE 4` y `P3·20` repite `P2·4`. |
| **PARTE 4** (`PARTE_4_ok.pdf`) | `media_1795206377306_eb2768be.pdf` | **6** | 265 762 | `33046037d4bd9ddfb777f86fc3c2a29af16d35de63f5a83e2f1073790f3b76a8` | **8** (`P4·1` tiene 0; las 8 imágenes de `P4·2–6` son idénticas bit a bit a `P3·15–19`) | ✅ **100 % Completado** | Recepción de oferta de vale corporativo (tocar panel amarillo = aceptar; `Rechazar` = anula y envía a `NO DISPONIBLE`), viaje con etiqueta amarilla `VALE CORPORATIVO`, pantalla de cierre con alerta `"⚠ Falta seleccionar la empresa"`, formulario `Vales digitales Taxitel` (Empresa, listas dinámicas `Nombres de pasajeros` y `Destinos` con `+/✕`, reglas de `Nota adicional`: espera `1 sol cada 3 min`, carga, mensajería, peaje/playa/aeropuerto, `Guardar preliminar`), calificación al pasajero (5★), `Editar Vale` y `COMPLETAR SERVICIO`. |
| **TOTAL** | **4 archivos PDF** | **51** | **3 330 117** | **4/4 verificados** | **72 objetos (60 únicos, 12 duplicados)** | ✅ **51 / 51 páginas analizadas** | **28 vistas de interfaz + 1 ficha didáctica, 4 módulos, 19 procedimientos, 41 pasos, 60 reglas de negocio, 11 vacíos de validación, 31 estados (en 5 familias) y 70 transiciones.** |

---

## 3. Estado Real de las Imágenes y Trazabilidad (Distinción Estricta)

Se distingue rigurosamente entre el análisis/extracción experimental realizado fuera del workspace y el pipeline de producción que se ejecutará en la Fase 2:

| Etapa del recurso gráfico | Estado actual (2026-11-26) | Evidencia / Ubicación | Responsable siguiente |
|---|---|---|---|
| **1. Inspección visual y estructural de las 51 páginas** | ✅ **Completado (100 %)** | 51 páginas renderizadas en `brain/.../scratch/renders/parte1..4/` + `content-source/review/pages/` | Cerrado |
| **2. Extracción experimental y detección de duplicados por hash** | ✅ **Completado en espacio temporal (72/72 objetos PNG)** | `brain/.../scratch/extract_test/` (72 PNG) y `embedded_images_index.json` (60 hashes únicos, 12 duplicados, 0 trazados vectoriales rojos) | Cerrado (demostró viabilidad al 100 %) |
| **3. Extracción determinista de maestras PNG y recortes (`content-source/`)** | ✅ **Completado (`T2.2`)** | `61` maestras PNG intactas en `content-source/parte1..4/masters/` + `content-source/manifest.json` (`SHA-256: 4CB223AC…601B` en doble corrida), `12` duplicados, `4` omitidos/parche (excluidos de Git) | Cerrado (`T2.2`) |
| **4. Anonimización determinista y optimización a WebP (`public/content/`)** | ✅ **Completado (`T2.3`)** | `61/61` WebP derivadas (`< 200 KB`; compuestas `< 300 KB`) en `public/content/parte1..4/img/*.webp` (`22` limpias + `39` anonimizadas por `anonymization.rules.mjs`, `0 needs-review`, excluidas de Git) | Cerrado (`T2.3`) |
| **5. Hoja HTML e inspección visual humana (`content-source/review/`)** | ✅ **Aprobada por el Responsable Técnico (`2026-11-26`, 0 observaciones)** | `content-source/review/index.html` interactivo (`61/61`: `39` ANONIMIZADAS OK + `22` LIMPIAS OK), `61` grillas y `39` comparativas derivadas | Cerrado (**Puerta `P2` aprobada**) |
| **6. Asociación de imágenes y coordenadas `rect` en `module.json`** | 🟡 **En progreso (`2/4` módulos publicados en `T4.2`–`T4.3`)** | Validados con `validate-content.mjs`: `public/content/parte1/module.json` (`12` pasos) y `parte2/module.json` (`11` pasos); pendientes `parte3` y `parte4` | **Fase 5 (`T5.1`, `T5.2`)** |

---

## 4. Resumen de la Arquitectura Consolidada en v2.3

1. **Dos modos complementarios y un motor de recorridos compartido (`ARQUITECTURA_BASE.md` §8 y §9):**
   - **Modo Capacitación:** **4 módulos temáticos**, **19 procedimientos** (`6 + 5 + 5 + 3 = 19`) y **41 pasos** (`12 + 11 + 12 + 6 = 41`) sobre las capturas originales de los PDF (`max-scale: 1.3×`), con resaltados conscientes de marcas incrustadas (`annotationsBaked`) y práctica guiada por hotspots.
   - **Modo Exploración (Simulador H-E2):** interfaz móvil reconstruida en Angular/SCSS dentro de `PhoneFrameComponent`, con soporte en vivo de **Modo Claro y Modo Nocturno**, formularios interactivos (`Vales digitales Taxitel`, cotizador `−/+`, checkboxes de `Cobrar vales`, filtros de `Historial` y `Normas`), botón *"Ver captura original del PDF"* y banner de transparencia `UnconfirmedBehaviorBannerComponent` para transiciones `INF`/`PEN`.
   - **Motor reutilizable *Interactive Product Tour* (`src/app/tour/`):** motor desacoplado de las reglas de Taxitel que soporta pasos `EXPLICATIVO`, `PRACTICO` y `CONDICIONAL`, máscara *spotlight* SVG, *auto-scroll* y *tooltip* con anticolisión, utilizado tanto en el Modo Capacitación como en las 4 misiones guiadas sobre el simulador.
2. **Modelado formal del dominio (`ARQUITECTURA_BASE.md` §10, §12 y §13):**
   - **31 estados discretos (`S01` a `S31`)** agrupados en **5 familias** (`1. Externo`: 1; `2. Base`: 4; `3. Servicio`: 13; `4. Menú`: 9; `5. Modal`: 4) y **70 transiciones (`TR-01` a `TR-70`)** completamente especificadas.
   - **60 reglas de negocio (`RN-01` a `RN-60`)** clasificadas en `DOC`, `INF` y `PEN`, más **11 vacíos de validación (`RV-01` a `RV-11`)** con comportamiento seguro definido.
   - **16 contratos TypeScript/JSON** listos para implementar sin `any`.
3. **Privacidad, seguridad y control de acceso real (`ARQUITECTURA_BASE.md` §0.1 `CA-01`, §5 `RNF-08`, §14.1 y §15.2):**
   - Bajo **`DA-26` (Opción B, Enmienda `CA-01`)**, los 4 PDF originales y las **61 maestras PNG** en `content-source/` se conservan **100 % intactos** y **excluidos de Git** mediante `.gitignore`.
   - Las **61 imágenes `.webp` derivadas** en `public/content/parte1..4/img/` se generan mediante **Sharp** aplicando **anonimización determinista** sobre datos personales u operativos identificables (nombres completos, fotografías/iniciales, placas `1DD-EDD` → `ABC-123`, código `X13` → `CONDUCTOR DEMO X13`, direcciones/referencias, zonas, razones sociales, mensajes de central, escritorio del dispositivo y etiquetas/POIs identificables en mapas), conservando los elementos genéricos de interfaz necesarios para la capacitación, y permaneciendo también fuera de Git durante esta etapa. En el futuro simulador regirá `useAnonymizedNamesInSimulator = true`.
   - Se mantiene estrictamente la separación entre: *(1)* exclusión total de `content-source/` y `.webp` en `.gitignore` (`DA-08`), *(2)* exclusión de `content-source/` y `tools/` en el build de `dist/`, *(3)* medidas anti-indexación (`robots.txt` y `meta noindex, nofollow`) y *(4)* **Cloudflare Access / Zero Trust (`DA-03`) obligatorio antes de cualquier publicación externa** (la anonimización no sustituye el control de acceso).

---

## 5. Estado de las 32 Decisiones Arquitectónicas (`DA-01` a `DA-32`)

El detalle completo y sincronizado se encuentra en `docs/ARQUITECTURA_BASE.md` **§19** (`28 + 2 + 1 + 1 = 32`):

| Categoría | Cantidad | Identificadores exactos |
|---|---:|---|
| **`CERRADA` (Decisiones técnicas definitivas)** | **28** | `DA-01`, `DA-02`, `DA-05`, `DA-06`, `DA-07`, `DA-09`, `DA-10`, `DA-12`, `DA-13`, `DA-14`, `DA-15`, `DA-16`, `DA-17`, `DA-18`, `DA-19`, `DA-20`, `DA-21`, `DA-22`, `DA-23`, `DA-24`, `DA-25`, `DA-26` *(Opción B / Enmienda `CA-01`, aprobada el 2026-11-26)*, `DA-27`, `DA-28`, `DA-29`, `DA-30`, `DA-31`, `DA-32` *(implementación local aprobada el 2026-11-25)* |
| **`PENDIENTE DE AUTORIZACIÓN` (Responsable Técnico)** | **2** | `DA-03`, `DA-08` *(ninguna bloquea la implementación local en Fase 0–8)* |
| **`PENDIENTE DE VALIDACIÓN EXTERNA` (Negocio Taxitel, no bloqueante)** | **1** | `DA-11` *(agrupa los 11 vacíos `RV-01` a `RV-11`)* |
| **`DESCARTADA` (Reemplazada en historial)** | **1** | `DA-04` *(enfoque preliminar `E1`, reemplazado por `DA-18` `H-E2`)* |
| **TOTAL** | **32** | **`DA-01` a `DA-32` (`28 + 2 + 1 + 1 = 32`)** |

**Detalle de las 2 decisiones `PENDIENTES DE AUTORIZACIÓN` del Responsable Técnico:**
1. **`DA-08` (Opcional para remoto GitHub, no bloqueante):** los 4 PDF originales, `content-source/` completo y las WebP derivadas permanecen fuera de Git mediante `.gitignore` durante la etapa local actual, sin remoto configurado.
2. **`DA-03` (Bloqueante antes de exponer cualquier URL externa):** autorizar el despliegue externo bajo **Cloudflare Access (Zero Trust)** (requisito obligatorio previo a cualquier publicación, independientemente de la anonimización de las WebP derivadas).

---

## 6. Historial de Ejecuciones

### Ejecución 1 — 2026-11-20 — Análisis de PARTE 1 y arquitectura preliminar (v1.0)
- [x] Verificación de acceso a los 4 PDF y entorno (Node.js v24.17.0, npm v11.13.0, Java 21).
- [x] Extracción de texto y renderizado de las 13 páginas de PARTE 1 (144 DPI) en `docs/scratch/`.
- [x] Creación inicial de `docs/ARQUITECTURA_BASE.md` (v1.0) y `docs/PROGRESO.md`.
- *Nota conservada:* dejó instalados temporalmente `mupdf` y `pdf-parse` en la raíz del proyecto (limpiados en `T0.2`).

### Ejecución 2 — 2026-11-21 — Auditoría técnica sobre PARTE 1 (v1.1)
- [x] Corrección de versión objetivo a Angular `22.3.0` y verificación de Git `2.55.0.windows.3`.
- [x] Descarte de Vercel Hobby por restricción comercial; recomendación de Cloudflare.
- [x] Separación entre Modo Capacitación y Modo Exploración; clasificación de transiciones y reglas de PARTE 1; documentación de limitaciones de `localStorage`.
- [x] Actualización de `docs/ARQUITECTURA_BASE.md` (v1.1) y `docs/PROGRESO.md` con decisiones `DA-01` a `DA-16`.

### Ejecución 3 — 2026-11-23 — Análisis de los 4 PDF e inicio de v2.0 (interrumpida)
- [x] Creación del respaldo íntegro `docs/historial/ARQUITECTURA_BASE_v1.1.md` (SHA-256 `3A64425F…BAE56`).
- [x] Extracción de texto, renderizado e inspección visual de PARTE 2 (12 págs.), PARTE 3 (20 págs.) y PARTE 4 (6 págs.).
- [x] Extracción experimental de los 72 objetos de imagen incrustados (60 únicos, 12 duplicados) y comprobación de que las marcas rojas están incrustadas en los píxeles (`redStroke=0`).
- [x] Consulta directa a páginas oficiales de Angular, Vercel y Cloudflare.
- ⚠️ *Incidente registrado:* la escritura de `docs/ARQUITECTURA_BASE.md` v2.0 se truncó en la línea 221 (`§2.7`) y no llegó a actualizar `docs/PROGRESO.md`.

### Ejecución 4 — 2026-11-24 — Consolidación completa de las 4 PARTES (v2.1 — Gemini 4 Argon)
- [x] Resolución de las 12 contradicciones entre v1.1, v2.0 truncada y `PROGRESO.md` (`A-01` a `A-12`).
- [x] Redacción completa de las 21 secciones (`§0` a `§20`) de `docs/ARQUITECTURA_BASE.md` v2.1 y sincronización de `docs/PROGRESO.md`.

### Ejecución 5 — 2026-11-25 — Auditoría final de consistencia y seguridad (v2.2 — Gemini 4 Argon)
- [x] **Corrección del conteo de decisiones (`C-24`):** sincronizado el desglose exacto de las 32 decisiones (`26 cerradas + 4 pendientes de autorización + 1 pendiente de validación externa + 1 descartada = 32`) en `ARQUITECTURA_BASE.md` §19 y `PROGRESO.md` §5.
- [x] **Corrección de familias de estados y suma de procedimientos (`C-25`):** corregido `§13.1` de 4 a **5 familias de estados** (`Externo`, `Base`, `Servicio`, `Menú`, `Modal`), depurada la nota de conteo de `§3.1` (`28 vistas → 31 estados`) y ajustado el Módulo 4 a **3 procedimientos** (`6 + 5 + 5 + 3 = 19 procedimientos`, `41 pasos`).
- [x] **Refuerzo de privacidad y control de acceso (`C-26`):** establecidos `Cloudflare Access (Zero Trust)` como requisito obligatorio para URLs externas con capturas originales, y `robots.txt`/`meta noindex` únicamente como medidas anti-indexación complementarias.
- [x] Cumplimiento estricto de restricciones previas a la autorización: cero modificaciones de código.

### Ejecución 6 — 2026-11-25 — Auditoría documental `v2.3` y Fase 0 hasta Puerta `P0` (Gemini 4 Neon + Gemini 4 Hydrogen)
- [x] **Auditoría documental pre-implementación (`v2.3`, `C-27`):** corregido el conteo global de `30` a **34 tareas** (`T0.1`–`T8.4`), reparadas 4 referencias cruzadas rotas (`§3.2`, `§10.2`, `§2.2.3–§2.2.4`), eliminado el espacio inicial en `'SIMULATE_EXTERNAL_SHORTCUT'` (`§10.2`), registrada la autorización `DA-32` (`27 + 3 + 1 + 1 = 32`) y aclarado que `DA-08` no bloquea la Fase 0.
- [x] **`T0.1` (Entorno base):** verificados `Node v24.17.0`, `npm 11.13.0`, `Git 2.55.0.windows.3` y `ng` global `22.1.2` (evitando reinstalación global innecesaria al usar `@angular/cli@22.3.0` local).
- [x] **`T0.2` (Limpieza de raíz y aislamiento `tools/pdf-extract/`):** eliminados `package.json`, `package-lock.json`, `node_modules/` de la raíz y `docs/scratch/extract-pdf.js`; movidos `extract-pdf.mjs` y `render-pages.mjs` a `tools/pdf-extract/`; desrastreada la carpeta `docs/scratch/` en Git conservando las referencias locales; instalados `mupdf ^1.28.6` y `sharp ^0.35.5` en `tools/pdf-extract/` con `npm --prefix tools/pdf-extract test` (`check-tools.mjs`) en verde.
- [x] **`T0.3` (Proyecto Angular `22.3.0` Zoneless + SCSS + Vitest):** generado el proyecto base con `@angular/cli@22.3.0` (`--style=scss --ssr=false --routing --zoneless --test-runner=vitest --file-name-style-guide=2016`), fijados `@angular/*` en `~22.3.0`, `typescript` en `~6.0.0` (`6.0.3` instalada), `rxjs` en `~7.8.2` (`7.8.2` instalada), `vitest` `^5.0.0` (`5.1.2` instalada), `"strict": true` en `tsconfig.json`, `<meta name="robots" content="noindex, nofollow, noarchive">` en `src/index.html` y `public/robots.txt`. Verificados `npm run build` (`dist/taxitel-capacitacion/browser/` con `0` coincidencias de `mupdf`) y `npx ng test --watch=false` (`1` archivo, `2` tests en verde).
- [x] **`T0.4` (Git local, `wrangler.jsonc`, `README.md` y sincronización):** `.gitignore` actualizado con exclusiones de seguridad (`docs/scratch/`, `content-source/pdf/`, `content-source/pdf/*.pdf`, `tools/pdf-extract/node_modules/`), `wrangler.jsonc` creado según `§15.3`, `README.md` creado y commit local `37b4353` registrado en `main` sin `git push` ni despliegue.

### Revisión final pre-`P0` — 2026-11-26 — Documentación y seguridad Git (Gemini 4 Neon + Gemini 4 Hydrogen)
- [x] **Normalización de `README.md`:** reescrito exclusivamente con información permanente del proyecto (descripción, tecnologías, requisitos, instalación, comandos, enlaces documentales y advertencias de privacidad/licencias), formato Markdown limpio y sin informe transitorio de Fase 0.
- [x] **Auditoría de seguridad del commit inicial `df1d50d`:** inspeccionado `git ls-tree df1d50d` y las 13 imágenes `docs/scratch/parte1_pages/page_01.png` a `page_13.png` (idénticas bit a bit a los blobs en `df1d50d`). Confirmado que los 4 PDF originales nunca estuvieron en Git y que las 13 imágenes de PARTE 1 **no contienen datos personales directos** (nombres de personas, teléfonos o placas), aunque sí muestran el escritorio Android real del dispositivo (`page_02.png`), solicitudes con direcciones/tarifas (`page_06.png`) y mensajes operativos reales de la central (`page_11.png`). Conservado el riesgo documentado sin reescritura de historial ni remoto configurado; si antes de añadir un remoto se decide limpiar `df1d50d`, se usará exclusivamente Git nativo (`git checkout --orphan`, sin instalar Python ni herramientas externas).
- [x] **Decisión tecnológica del Responsable Técnico (Java antes que Python):** se establece que no se instalará Python ni se introducirá como dependencia ni para mantenimiento de Git; el frontend permanece en Angular/TypeScript/Node.js/npm; MuPDF y Sharp siguen aislados en `tools/pdf-extract/`; y si en el futuro los requisitos justifican un backend, se priorizará **Java con Spring Boot y PostgreSQL** (`ARQUITECTURA_BASE.md` §6.4).
- [x] **Verificación de alcance pre-`P0`:** re-ejecutados `npm run build`, `npx ng test --watch=false`, `npm --prefix tools/pdf-extract test` y `git status`, confirmando que **Puerta `P0` sigue pendiente de aprobación** y **Fase 1 (`T1.1`–`T1.4`) no ha comenzado**.

### Ejecución 7 — 2026-11-26 — Fase 1 (`T1.1`–`T1.4`) hasta Puerta `P1` (Gemini 4 Neon + Gemini 4 Hydrogen)
- [x] **Aprobación de Puerta `P0`:** el Responsable Técnico aprobó la Puerta `P0` y autorizó ejecutar la Fase 1 (`T1.1` a `T1.4`).
- [x] **`T1.1` (Contratos TypeScript):** implementados los 16 contratos en los 10 archivos de `src/app/core/models/` + `index.ts` + `models.spec.ts` (`3` tests en verde; `0` usos de `any`; `npm run build` correcto).
- [x] **`T1.2` (`ContentService` y catálogo inicial):** implementados `src/app/core/services/content.service.ts` (caché en memoria con `shareReplay(1)` y limpieza de caché en errores), `content.service.spec.ts` (`5` tests con `provideHttpClientTesting()`, incluyendo HTTP `404` y reintento), `src/app/app.config.ts` (`provideZonelessChangeDetection()`, `provideRouter(..., withComponentInputBinding())`, `provideHttpClient()`) y `public/content/modules.json` (`4` módulos, `19` procedimientos, `41` pasos).
- [x] **`T1.3` (`ProgressService` y `LocalStorageProgressStore`):** implementados `src/app/core/services/progress.service.ts` (`PROGRESS_STORE`, `taxitel.progress.v1`, respaldo en memoria ante JSON corrupto, esquema inválido y `QuotaExceededError`) y `progress.service.spec.ts` (`6` tests en verde). Verificado aislamiento estricto de `localStorage`.
- [x] **`T1.4` (Tokens SCSS, `ShellComponent`, `HomeComponent`, `ModuleListComponent` y rutas lazy):** creados `src/styles/_tokens.scss` (shell + temas `light`/`dark` de `§8.4`), `src/styles/_mixins.scss`, `src/styles.scss`, `src/app/layout/shell/`, `src/app/features/home/`, `src/app/features/module-list/`, placeholders de ruta en `features/training/` y `features/exploration/`, `src/app/app.routes.ts` y pruebas (`shell.component.spec.ts`, `home.component.spec.ts`, `module-list.component.spec.ts`, `app.component.spec.ts`, `app.routes.spec.ts`). Suite completa: `8` archivos / `23` tests en verde con Vitest y `npm run build` con 4 chunks lazy separados (`home-component`, `module-list-component`, `training-placeholder-component`, `exploration-placeholder-component`). Commit local `4e005a7`.

### Ejecución 8 — 2026-11-26 — Aprobación de `P1` y preparación de Fase 2 (`T2.1`, sin extracción de capturas)
- [x] **Evidencias de commit `4e005a7` y exclusión de PDFs:** verificados `41` archivos modificados (`+3225 / -376`), `git ls-files "*.pdf"` en `0`, `.gitignore` bloqueando `content-source/pdf/*.pdf`, `23/23` tests en verde y `npm run build` consistente sobre el árbol limpio sin remoto.
- [x] **`T2.1` (`sources.config.mjs` y `verify.mjs --sources-only`):** implementada la verificación en solo lectura de los 4 PDF originales contra `ARQUITECTURA_BASE.md` §2.1 (`4/4` PDF, `51` páginas, `3 330 117` bytes, SHA-256 100 % verificados).
- [x] **Parada obligatoria por `DA-26`:** no se copiaron los PDF a `content-source/pdf/`, ni se extrajeron, recortaron ni convirtieron capturas con datos reales/operativos en espera de autorización expresa del Responsable Técnico.

### Ejecución 9 — 2026-11-26 — Enmienda `CA-01` (`DA-26` Opción B) y ejecución de Fase 2 (`T2.2`–`T2.4`) hasta Puerta `P2`
- [x] **Enmienda `CA-01` y cierre de `DA-26`:** actualizados `.gitignore` (excluyendo `content-source/` completo y `public/content/parte1..4/img/`), `docs/ARQUITECTURA_BASE.md` (`§0.1`, `§7.4`, `§19` con `28 + 2 + 1 + 1 = 32`) y `docs/ANONIMIZACION_IMAGENES.md`, estableciendo `useAnonymizedNamesInSimulator = true` y mantenimiento de `Cloudflare Access` (`DA-03`).
- [x] **`T2.2` (`catalog.config.mjs` y `extract.mjs`):** extraídas en frío las **61 maestras PNG intactas** (`content-source/parte1..4/masters/`), `51` renderizaciones de página (`review/pages/`), `61` grillas numeradas (`review/grids/`) y `content-source/manifest.json` (`12` duplicados, `4` omitidos/parche). Verificada determinismo en doble ejecución (SHA-256 de `manifest.json` idéntico: `4CB223AC21DCCE9D51D67C14043B8F5558DEB65BB3047803691F5894517B601B`).
- [x] **`T2.3` (`anonymization.rules.mjs`, `optimize.mjs` y auditoría visual):** definidas reglas explícitas para las `61/61` maestras (`22` limpias, `39` anonimizadas, `0 needs-review`), generadas `61/61` `.webp` derivadas (`< 200 KB`; compuestas `< 300 KB`) y `content-source/review/index.html`. Inspeccionadas visualmente todas las `61` grillas maestras y las `39` comparativas derivadas (incluyendo corrección de bordes/etiquetas en 25 capturas y re-verificación de 0 fugas). `verify.mjs --all` en verde (`4/4` PDF + `61/61` maestras y WebP).
- [x] **`T2.4` (`validate-content.mjs`, `validate-content.test.mjs` y scripts):** implementado validador integral de catálogo, hashes SHA-256 de maestras/WebP, dimensiones reales vía `sharp().metadata()`, cobertura de `anonymization.rules.mjs`, rangos `rect` `[0,100]` y reglas `RN-01`..`RN-60`, más `5/5` pruebas positivas y negativas con `node:test`. Agregado script `"validate:content"` en `package.json` raíz y scripts en `tools/pdf-extract/package.json`.
- [x] **Verificación final y auditoría de seguridad:** `verify.mjs --all` (`4/4` PDF / `61/61` manifiesto), `npm run validate:content`, `npm --prefix tools/pdf-extract run test:validate` (`5/5`), `npm --prefix tools/pdf-extract test` (`check-tools OK`), `npx ng test --watch=false` (`8` archivos / `23` tests en verde), `npm run build` (`267.02 kB` inicial + `4` chunks lazy), `git ls-files '*.pdf'`, `'content-source/*'`, `'public/content/parte*'` todos en `0`, `dist/` con `0` archivos `content-source/`, `0` menciones de `mupdf`, `61` WebP anonimizadas en `dist/` y `ARQUITECTURA_BASE_v1.1.md` con SHA-256 `3A64425F081C65417231832B66E6E66AD524F4D33308FB354A698EBB9FFBAE56` intacto.

### Ejecución 10 — 2026-11-26 — Inspección visual manual de las 61 imágenes y cierre documental de Puerta `P2`
- [x] **Inspección visual manual satisfactoria (`61/61`):** el Responsable Técnico completó la revisión visual en la galería interactiva [`content-source/review/index.html`](../content-source/review/index.html) confirmando **`39` imágenes `ANONIMIZADAS` visualmente correctas**, **`22` imágenes `LIMPIAS` visualmente correctas** y **`0` observaciones visuales pendientes**.
- [x] **Re-verificación integral de cierre `P2`:**
  - `node tools/pdf-extract/verify.mjs --all`: **`4/4` PDF verificados** (`51` páginas, `3 330 117` bytes) y **`61` entradas de `manifest.json` verificadas** (maestras PNG y WebP derivadas con hashes esperados intactos).
  - `npm run validate:content`: **`4` módulos catalogados \| `61` maestras intactas \| `61` WebP verificadas (`0 needs-review`) \| `0` `module.json` validados** (`0` imágenes faltantes, `0` errores).
  - `npx ng test --watch=false`: **`8` archivos / `23` tests** Angular en verde.
  - `npm run build`: compilación limpia (`267.02 kB` inicial + `4` chunks *lazy*).
  - **Integridad Git y respaldo histórico:** `git status --short` limpio (`0` pendientes antes del cierre documental), `git remote -v` vacío, `git ls-files '*.pdf'` = `0`, `git ls-files 'content-source/*'` = `0`, `git ls-files 'public/content/parte*'` = `0` y SHA-256 de `docs/historial/ARQUITECTURA_BASE_v1.1.md` intacto (`3A64425F081C65417231832B66E6E66AD524F4D33308FB354A698EBB9FFBAE56`).
- [x] **Cierre oficial de `Puerta P2`:** Fase 2 aceptada el `2026-11-26`; **Fase 3 no iniciada** en espera de autorización expresa del Responsable Técnico.

### Ejecución 11 — 2026-11-26 — Implementación de Fase 3 (`T3.1`–`T3.4`) hasta Puerta `P3`
- [x] **Autorización de Fase 3:** el Responsable Técnico autorizó iniciar `T3.1`–`T3.4` tras el cierre formal de Puerta `P2`.
- [x] **`T3.1` (`src/app/engine/`):** implementados `rect.utils.ts`, `PhoneFrameComponent` (temas `light`/`dark`), `HighlightOverlayComponent` (regla `DA-06`: `box`/`arrow` → `pulse-halo` cuando `annotationsBaked === true`), `HotspotLayerComponent` (botones accesibles con teclado/ARIA) y `ScreenCaptureComponent` (límite `1.3×` de `DA-24` y `data-capture-id`), más 4 suites de pruebas (`6` tests nuevos). Validación tras `T3.1`: `12` archivos / `29` tests en verde y `npm run build` OK.
- [x] **`T3.2` (`TourTargetResolverService` y `TourActionHandlerService`):** implementados `tour.types.ts`, `TourTargetResolverService` (soporte `capture-rect`, `dom-selector`, `stage-center`, `ResizeObserver`, `scrollIntoView` respetando `prefers-reduced-motion` y limpieza de listeners) y `TourActionHandlerService` (validación práctica `targetId`/`actionType` y evaluación segura de rutas anidadas y los 5 operadores `eq`, `neq`, `gt`, `gte`, `contains`). Validación tras `T3.2`: `14` archivos / `34` tests en verde y `npm run build` OK.
- [x] **`T3.3` (`TourEngineService`):** implementada la máquina de estados del recorrido (`idle`/`running`/`paused`/`completed`), Signals reactivos, `stepChanged$`, bloqueo/desbloqueo de pasos `EXPLICATIVO`/`PRACTICO`/`CONDICIONAL`, conteo de errores, omisión (`allowSkip`) y reinicio. Validación tras `T3.3`: `15` archivos / `36` tests en verde y `npm run build` OK.
- [x] **`T3.4` (`TourOverlayComponent`, `TourTooltipComponent`, `TourProgressComponent`):** implementados `tooltip-position.ts` (4 direcciones, colisión/flip y fallback *bottom/top sheet* móvil), máscara SVG *spotlight* con escudos exteriores en `TourOverlayComponent`, diálogo accesible con teclado y cita de fuente en `TourTooltipComponent`, barra segmentada en `TourProgressComponent` y barril `src/app/tour/index.ts`.
- [x] **Verificación integral de cierre `P3`:** `npx ng test --watch=false` (`18` archivos / `41` tests en verde), `npm run build` (`267.02 kB` inicial + `4` chunks *lazy*), `node tools/pdf-extract/verify.mjs --all` (`4/4` PDF, `61` entradas intactas), `npm run validate:content` (`61` maestras / `61` WebP con `0 needs-review`), `0` importaciones de `features/` y `0` usos de `any` en `src/app/engine/` y `src/app/tour/`, `0` archivos PDF/PNG/WebP en Git y respaldo `v1.1` intacto.

### Ejecución 12 — 2026-11-26 — Microajuste final acotado pre-cierre de Puerta `P3` (`T1`–`T4`, sin commit)
- [x] **T1 (`TourTooltipComponent` y accesibilidad):** añadido `max-height` adaptativo al viewport (`maxHeightPx`) y `overflow-y: auto` + `overscroll-behavior: contain`, gestión automática del foco en `#dialogEl` al cambiar `step().id`, avance con `Enter` únicamente en pasos `EXPLICATIVO` fuera de controles interactivos internos (`button`, `a`, campos editables) y preservación de `ArrowRight`/`ArrowLeft`/`Escape` (`tour-tooltip.component.spec.ts`: `3` tests en verde).
- [x] **T2 (`TourTargetResolverService`):** agregado `MutationObserver` acotado y autolimpieza en `observeTarget()` para detectar objetivos que aparezcan tras el renderizado, más pruebas de detección asíncrona y `prefers-reduced-motion: reduce` (`behavior: 'auto'`) (`tour-target-resolver.service.spec.ts`: `5` tests en verde).
- [x] **T3 (`TourEngineService`):** añadidas pruebas de guardas defensivas para `next()` bloqueado, `skipStep()` con `allowSkip: false`, `goToStep()` fuera de rango o en `idle` y `finish()` en `idle` sin alterar el comportamiento base (`tour-engine.service.spec.ts`: `3` tests en verde).
- [x] **T4 (Integración en memoria con `TestBed`):** creado `src/app/engine-tour.integration.spec.ts` componiendo `PhoneFrameComponent`, `ScreenCaptureComponent`, `HighlightOverlayComponent`, `HotspotLayerComponent`, `TourEngineService`, `TourTargetResolverService`, `TourActionHandlerService`, `TourOverlayComponent`, `TourTooltipComponent` y `TourProgressComponent` en flujo completo (`EXPLICATIVO` por `Enter` → `PRACTICO` por hotspot + `outsideClick` → `CONDICIONAL` → completado y reinicio).
- [x] **Validación integral y aprobación de Puerta `P3` (`2026-11-26`):** `npx ng test --watch=false` (`19` archivos / `46` tests en verde), `npm run build` (`267.02 kB` inicial + `4` chunks *lazy*), `verify.mjs --all` (`4/4` PDF, `61` entradas intactas), `validate:content` (`61` maestras / `61` WebP con `0 needs-review`), auditoría estática en `0` (`features/`, cruces `engine/`↔`tour/` y `any`). **Puerta `P3` aprobada formalmente**, conservando como criterios de aceptación de integración en Fase 4: *(1)* validación visual responsive en navegador (`360px`/`768px`/`1280px`), *(2)* medición real del tooltip en el DOM y *(3)* aplicación estricta de `DA-09` en el host (`TrainingPlayerComponent`).

### Ejecución 13 — 2026-11-26 — Implementación de Fase 4 (`T4.1`–`T4.3` + cierre oficial de Puerta `P4`)
- [x] **`T4.1` (`src/app/features/training/` y rutas):** implementados `training-player.helpers.ts` (`mapTrainingModuleToTourConfig`, `computeMaxAllowedStepIndex`, `isStepAccessible`), `CaptureStageComponent` (detección panorámica vs. `PhoneFrameComponent`), `ProcedureIndexComponent` (acordeón con bloqueo `DA-09`) y `TrainingPlayerComponent` (orquestador con sincronización de ruta `:moduleId`/`:stepIndex`, carga de `ContentService`, restauración de progreso desde `ProgressService`, pausa/reanudación, reinicio y registro al avanzar), integrados como rutas *lazy* en `src/app/app.routes.ts`.
- [x] **`T4.2` (`public/content/parte1/module.json`):** generados los **6 procedimientos** y **12 pasos** de PARTE 1 (ordenamiento didáctico `DA-07` ubicando `P1·13` en el paso 10) sobre las imágenes WebP anonimizadas, con hotspots, resaltados conscientes de `annotationsBaked` (`DA-06`), reglas `RN-01`..`RN-12` y marcado `"published"` en `public/content/modules.json`.
- [x] **`T4.3` (`public/content/parte2/module.json`, pruebas e integración en navegador real):** generados los **5 procedimientos** y **11 pasos** de PARTE 2 (incluyendo la lámina panorámica `p2-pg04-distancias.webp`, negociación con `−/+`, cotización, chat/emergencia y cierre), más 4 suites nuevas (`training-player.helpers.spec.ts`, `capture-stage.component.spec.ts`, `procedure-index.component.spec.ts`, `training-player.component.spec.ts`).
- [x] **Ajustes de integración en `src/app/tour/` (derivados de pruebas en Chrome real):**
  - `TourTooltipComponent` y `tooltip-position.ts`: medición real del tamaño/altura natural del tooltip sumando desbordamiento interno (`.tooltip-content`), cálculo universal de `maxHeightPx` en todas las ramas, disposición *bottom-sheet* móvil estable con cuerpo `.tooltip-content` desplazable y pie `<footer class="tooltip-actions">` fijo (botón `Siguiente` siempre accesible incluso con feedback), auto-desplazamiento hacia el feedback respetando `prefers-reduced-motion`, escucha reactiva de `resize` en `window` y guardia anti-solapamiento sobre el objetivo en móvil.
  - `TourOverlayComponent`: actualización reactiva de la máscara SVG y los 4 escudos exteriores al redimensionar el viewport sin recargar la página.
  - `TourEngineService` y `TourProgressComponent`: parámetro opcional `initialOutcomes` en `start()` para restaurar conteos y estados de pasos completados/omitidos tras recargar, más integración de `DA-09` (`maxAccessibleStepIndex` en `TourProgressComponent` para restringir saltos a pasos futuros no visitados).
- [x] **Verificación técnica y visual en navegador (`360×740`, `422×729`, `768×1024`, `1280×800`):**
  - `npm run validate:content`: **`4` módulos catalogados | `61` maestras intactas | `61` WebP verificadas (`0 needs-review`) | `2` `module.json` validados**.
  - `npx ng test --watch=false`: **`23` archivos / `57` tests en verde** (Vitest).
  - `npm run build`: **`274.74 kB`** inicial (`74.71 kB` transferencia) + 4 chunks *lazy* (`training-player-component` `64.25 kB`).
  - Chrome DevTools sobre `http://localhost:4200`: validados redirección `DA-09` (`/paso/8` → `/paso/1`), recálculo dinámico de `.outside-shield` tras `resize` en vivo, restauración de `"1 completados"` al recargar `/paso/2`, vista panorámica (`1451×746`), `0` overflow horizontal, `0` errores/warnings de consola y `0` peticiones fallidas. Mediciones móviles confirmadas antes y después del feedback: en `360×740`, `.tour-tooltip` acotado en `top: 419, bottom: 728` (`height: 309 <= 740`) con `.tooltip-content` desplazable (`286 > 194`) y `Siguiente` fijo clicable en `(288.68, 696.60)`; en `422×729` (`innerHeight: 730`), `.tour-tooltip` acotado en `top: 420, bottom: 718` (`height: 298 <= 730`) con `.tooltip-content` desplazable (`245 > 183`) y `Siguiente` fijo clicable en `(351.08, 686.60)`. En `768×1024` y `1280×800`, comportamiento flotante de escritorio preservado (`is-sheet: false`) dentro del viewport.
  - `node tools/pdf-extract/verify.mjs --all`, auditoría estática (`0` `any`, `0` cruces `engine/`↔`tour/`, `0` imports de `features/`, `0` imports de `progress-store` en `training/`) y respaldo `v1.1` intactos. **✅ Puerta `P4` aprobada formalmente el 2026-11-26** y registrada localmente en Git. **Fase 5 no iniciada**, en espera de autorización explícita.

### Ejecución 14 — 2026-11-30 — Optimización Mobile First (90 % celulares, Pasos 11–12, Inicio/Menú y Enmienda `CA-02`)
- [x] **Inspección y reordenamiento de Módulos 1 y 2 + mejoras previas sin commit:** reordenado `p1-s05` (`Ver los viajes`, pág. 6) ↔ `p1-s06` (`Elegir Servicio de Calle`, pág. 7) en `public/content/parte1/module.json`, y movidos al final de `public/content/parte2/module.json` (`order: 10` y `11`) `p2-s07` (`Extra: Botón A50 (emergencia)`) y `p2-s08` (`Extra: Botón Chat Base`) dentro de `p2-proc-ejecucion`, lenguaje cotidiano sin botón `Omitir`, avance libre entre pasos, nombres reales de lugares de Arequipa con `75 mtrs.` de origen y servidor LAN opcional (`start:lan`).
- [x] **Reescritura y optimización de los Pasos 11 (`p1-s11` Mensajes con la central) y 12 (`p1-s12` Botón de emergencia):**
  - Documentada en `ARQUITECTURA_BASE.md` (`§0.1 CA-02`) la discrepancia de numeración ("pasos 11 y 12" corresponden a `p1-s11` y `p1-s12` en `parte1/module.json`; la hoja de ruta técnica `§17` usa Fases `0–8` y Tareas `T0.1–T8.4`).
  - Redacción directa móvil, coordenadas `rect` calibradas (`[35,86,30,13]` para `(⇄)` en Paso 3; `[6,85,28,14]` para `💬` en Paso 11; `[65,86,30,13]` para `⚠` en Paso 12), resaltados educativos añadidos en las capturas de resultado (`hl-p1-s11-escribir` en `p1-pg11-mensajes`, `hl-p1-s12-cancelar` y `hl-p1-s12-enviar` en `p1-pg12-dlg-alerta`) y mensajes claros de éxito y error propagados vía `training-player.helpers.ts` (`successMessage`).
- [x] **Motor visual y recorrido guiado Mobile First (`engine/`, `tour/`, `training/`):**
  - `PhoneFrameComponent`: diseño fluido sin bisel decorativo en `< 768 px` (evita "teléfono dentro de otro teléfono" en móviles manteniendo intacto el marco en tablet/escritorio).
  - `ScreenCaptureComponent`: carga `decoding="async"` / `loading="lazy"` opcional, tope `1.3×` (`DA-24`) y mayor altura móvil (`clamp(320px, calc(100dvh - 224px), 680px)`) aprovechando la barra inferior compactada, sin botón `Ampliar` ni modal extra.
  - `HighlightOverlayComponent` (sin etiquetas flotantes `.hl-label` sobre la imagen ni líneas verdes superpuestas) y `HotspotLayerComponent` (botón táctil transparente sin borde/halo verde y área táctil ampliada `::after` de `8 px` + `touch-action: manipulation`).
  - `CaptureStageComponent`: sin barra de pestañas `.capture-tabs`; los flujos acción→resultado (`p1-s03`, `p1-s11`, `p1-s12` y equivalentes de `parte2`) abren directamente la captura o diálogo resultante al tocar el botón indicado (modal superpuesto en Paso 12 con botón discreto `← Volver`), `p2-s04` (`Dar tu precio`) muestra directamente la captura `p2-pg05-datos-servicio` (retirando `1. Lista de pedidos` de `parte2/module.json`), y en `≥ 768 px` se conserva la vista lado a lado para pares de captura.
  - `TourTooltipComponent`, `TourOverlayComponent`, `TourTargetResolverService` y `TrainingPlayerComponent`: soporte reactivo de `window.visualViewport` (`src/app/tour/viewport.utils.ts`) frente a teclados virtuales, barra paso a paso fija abajo más compacta (`[dockBottom]="true"`, máx `160 px` en móvil, sin etiquetas `Tu turno`/`Observa` ni botón `✕` y título junto a `Paso X de Y`), desplazamiento automático (`ensureVisible`) calculado sobre `rectPx`, botones de `≥ 44 px` en `320 px`, retiro de `<app-procedure-index>` («Ver todos los pasos»), `Pausar guía`, `← Módulos`, `<app-tour-progress>` y `Reiniciar`, y redirección directa a Inicio (`/`) con guardado síncrono al pulsar **Finalizar** en el último paso.
- [x] **Simplificación de Inicio, Menú y Catálogo (`HomeComponent`, `ShellComponent`, `ModuleListComponent`):**
  - `ShellComponent`: encabezado en una sola fila con marca compacta, botones `Inicio` y `Módulos` juntos y badge de avance (`%`), eliminando `Simulador` del encabezado para dar más espacio vertical a las capturas; pie resumido en una línea.
  - `HomeComponent`: portada limpia con CTA principal a todo lo ancho (`min-height: 52 px`), barra de avance compacta, acceso directo a módulos publicados (`Empieza directo`) y enlace discreto al simulador (sin siglas técnicas `H-E2` en portada).
  - `ModuleListComponent`: tarjetas simplificadas sin tabla técnica de páginas PDF y bloque `Prácticas en el simulador` plegado por defecto (`<details>`).
- [x] **Verificación ejecutada (distinción estricta entre pruebas automatizadas, navegador/emulador y dispositivo físico):**
  - **Validación de contenido y activos (`Node.js`):** `npm run validate:content` OK (`4` módulos catalogados | `61` maestras intactas | `61` WebP verificadas | `2 module.json` validados); `node tools/pdf-extract/verify.mjs --all` OK (`4/4` PDF, `61` entradas intactas); SHA-256 de `docs/historial/ARQUITECTURA_BASE_v1.1.md` intacto (`3A64425F081C65417231832B66E6E66AD524F4D33308FB354A698EBB9FFBAE56`); `0` PDFs/PNGs/WebPs en `git ls-files`.
  - **Pruebas unitarias (`Vitest` / `jsdom`):** `npx ng test --watch=false` → **`23` archivos / `67` tests en verde**.
  - **Build de producción:** `npm run build` → **`275.24 kB`** (`74.75 kB` transferencia estimada inicial) + 4 chunks *lazy*, `0` warnings de presupuesto.
  - **Navegador en Chrome DevTools (emulador de viewports en PC, `http://localhost:4200`):** verificados `/`, `/capacitacion/parte1/paso/1`, `/capacitacion/parte1/paso/11` y `/capacitacion/parte1/paso/12` en **`320×568`**, **`360×640`**, **`390×844`** y **`1280×800`** con `0` overflow horizontal (`scrollWidth <= innerWidth`), encabezado móvil de `50.25–50.59 px` con único enlace `Inicio`, barra `.tour-tooltip.is-docked-bottom` fija abajo en todos los viewports, `0` solapamiento sobre `💬` (`p1-s11`) y `⚠` (`p1-s12`) tras auto-scroll (`overlap: false` y `elementFromPoint` directo al botón activo), cambio automático a pestaña 2 sin banner verde de éxito ni leyendas inferiores, `0` botones `Ampliar` ni `.hl-label`, `0` errores de consola y `0` peticiones HTTP fallidas.
  - **Dispositivos físicos reales (`Chrome para Android`, `Samsung Internet`, `Safari para iOS`) y red 3G/4G móvil:** ⏳ **Pendientes de prueba manual en teléfonos físicos** (las comprobaciones hasta ahora corresponden a Vitest + Chrome DevTools en escritorio). **Fase 5 no iniciada**, sin commit adicional aún.

---

## 7. Avance del Plan de Implementación (34 Tareas en `ARQUITECTURA_BASE.md` §17)

- [x] **Autorización de implementación local (`DA-32`)** — *Aprobada por el Responsable Técnico el 2026-11-25 (`DA-08` no bloqueante con exclusión local en `.gitignore`)*.
- [x] **Fase 0 (`T0.1`–`T0.4`, Puerta `P0`):** Verificación de entorno, limpieza de raíz (`T0.2`), creación del proyecto Angular `22.3.0` Zoneless + SCSS + Vitest (`T0.3`), configuración base de Git + `wrangler.jsonc` (`T0.4`). **✅ Puerta `P0` aprobada el 2026-11-26.**
- [x] **Fase 1 (`T1.1`–`T1.4`, Puerta `P1`):** Implementación de los 16 contratos TypeScript, `ContentService`, `ProgressService` (`LocalStorageProgressStore`), tokens SCSS, `ShellComponent`, `HomeComponent`, `ModuleListComponent` y rutas lazy-loaded (`4e005a7`). **✅ Puerta `P1` aprobada el 2026-11-26.**
- [x] **Fase 2 (`T2.1`–`T2.4`, Puerta `P2`):** Pipeline completo en `tools/pdf-extract/` (`verify.mjs`, `extract.mjs`, `anonymization.rules.mjs`, `optimize.mjs`, `validate-content.mjs`, `validate-content.test.mjs`) con `61` maestras PNG intactas en `content-source/`, `61` WebP derivadas anonimizadas (`0 needs-review`), `review/index.html` e inspección visual manual `61/61`. **✅ Puerta `P2` aprobada el 2026-11-26.**
- [x] **Fase 3 (`T3.1`–`T3.4`, Puerta `P3`):** Motor visual `src/app/engine/` y motor reutilizable *Interactive Product Tour* `src/app/tour/` con microajuste final e integración en memoria (`19` archivos / `46` tests en verde). **✅ Puerta `P3` aprobada el 2026-11-26.**
- [x] **Fase 4 (`T4.1`–`T4.3`, Puerta `P4`):** Implementación del Modo Capacitación (`TrainingPlayerComponent`, `CaptureStageComponent`, `ProcedureIndexComponent`), `parte1/module.json` (6 procedimientos, 12 pasos) y `parte2/module.json` (5 procedimientos, 11 pasos), validación responsive en Chrome, medición DOM del tooltip y guarda `DA-09` (`23` archivos / `57` tests en verde). **✅ Puerta `P4` aprobada el 2026-11-26.**
- [ ] **Fase 5 (`T5.1`–`T5.3`, Puerta `P5`):** Carga completa de `parte3/module.json` (5 procedimientos, 12 pasos) y `parte4/module.json` (3 procedimientos, 6 pasos) y verificación integral de los 19 procedimientos y 41 pasos.
- [ ] **Fase 6 (`T6.1`–`T6.3`, Puerta `P6`):** Implementación de `seed-data.json`, `SimulationRules`, `StateMachine` pura (31 estados `S01`–`S31` en 5 familias y 70 transiciones `TR-01`–`TR-70`) y `SimulationEngineService`.
- [ ] **Fase 7 (`T7.1`–`T7.5`, Puerta `P7`):** Implementación de `ExplorerShellComponent`, `ScreenRendererComponent`, las 15 pantallas/formularios/menú, los 4 diálogos modales, `UnconfirmedBehaviorBannerComponent` y las 4 misiones guiadas (`simulator-tours.json`).
- [ ] **Fase 8 (`T8.1`–`T8.4`, Puerta Final `P8`):** Auditorías automatizadas de accesibilidad/responsive, seguridad/privacidad (`content-source/` fuera de `dist/`, requisitos de Cloudflare Access), licencias/bundle (`mupdf` fuera de `dist/`) y build final de producción.

---

## 8. Inventario Actual de Archivos en el Workspace (`d:\Usuarios\JORGE\Desktop\APLICATIVO`)

| Ruta en el workspace | Estado | Descripción |
|---|---|---|
| `docs/ARQUITECTURA_BASE.md` | ✅ **Vigente (`v2.3 + CA-01 + CA-02`)** | Documento maestro de arquitectura consolidada (21 secciones, `§0` a `§20` + Enmiendas `CA-01` y `CA-02`) |
| `docs/ANONIMIZACION_IMAGENES.md` | ✅ **Vigente (Fase 2)** | Política aplicada bajo `DA-26` Opción B: inventario de `61` maestras (`22` limpias, `39` anonimizadas) y criterios por categoría |
| `docs/PROGRESO.md` | ✅ **Vigente (`v2.3 + CA-01 + CA-02`)** | Este documento de estado y seguimiento, sincronizado con `ARQUITECTURA_BASE.md` |
| `docs/historial/ARQUITECTURA_BASE_v1.1.md` | ✅ **Respaldo histórico intacto** | Copia íntegra de la versión 1.1 del 2026-11-21 (SHA-256 `3A64425F…BAE56`) |
| `package.json`, `angular.json`, `tsconfig*.json` | ✅ **Fases 0–2 (`T0.3`, `T2.4`)** | Configuración Angular `22.3.0`, TypeScript `~6.0.0` (`strict: true`), RxJS `~7.8.2`, Vitest `^5.0.0`, Zoneless, SCSS y script `validate:content` |
| `src/styles/` (`_tokens.scss`, `_mixins.scss`) | ✅ **Fase 1 (`T1.4`)** | Tokens globales Taxitel, mixins responsive (`360px`, `768px`, `1024px`, `1280px`) y temas `light`/`dark` de `§8.4` |
| `src/app/core/` (`models/` y `services/`) | ✅ **Fase 1 (`T1.1`–`T1.3`)** | 16 contratos TypeScript sin `any`, `ContentService` con caché y `ProgressService` + `LocalStorageProgressStore` |
| `src/app/engine/` (`T3.1`) | ✅ **Fase 3 (`T3.1`)** | `PhoneFrameComponent`, `ScreenCaptureComponent` (`1.3×`), `HighlightOverlayComponent` (`DA-06`), `HotspotLayerComponent` y `rect.utils.ts` |
| `src/app/tour/` (`T3.2`–`T3.4` + Fase 4) | ✅ **Fases 3–4 (`T3.2`–`T3.4`, `T4.1`, `T4.3`)** | `TourTargetResolverService`, `TourActionHandlerService`, `TourEngineService` (`initialOutcomes`), `TourOverlayComponent` (resize reactivo), `TourTooltipComponent` (`tooltip-position.ts`, medición DOM y anticolisión móvil) y `TourProgressComponent` (soporte `DA-09`) |
| `src/app/engine-tour.integration.spec.ts` | ✅ **Fase 3 (`T4` microajuste)** | Prueba de integración en memoria (`TestBed`) conectando `engine/` + `tour/` completos |
| `src/app/layout/shell/`, `features/` (`home`, `module-list`, `training`) y `app.routes.ts` | ✅ **Fases 1 y 4 (`T1.4`, `T4.1`)** | `ShellComponent`, `HomeComponent`, `ModuleListComponent`, `TrainingPlayerComponent`, `CaptureStageComponent`, `ProcedureIndexComponent`, `training-player.helpers.ts`, placeholder de exploración y enrutado *lazy-loaded* |
| `public/content/modules.json`, `parte1/module.json`, `parte2/module.json` y `public/robots.txt` | ✅ **Fases 0–4 (`T0.3`, `T1.2`, `T4.2`, `T4.3`)** | Catálogo base (`parte1` y `parte2` publicados), guiones completos de PARTE 1 (`12` pasos) y PARTE 2 (`11` pasos) y directiva `Disallow: /` |
| `public/content/parte1..4/img/*.webp` | ✅ **Fase 2 (`T2.3`, ign. en Git)** | `61` imágenes `.webp` derivadas anonimizadas y optimizadas para runtime local |
| `content-source/` (`manifest.json`, `masters/`, `review/`) | ✅ **Fase 2 (`T2.2`–`T2.3`, ign. en Git)** | `61` maestras PNG intactas, `51` páginas base, `61` grillas, `39` comparativas derivadas y `review/index.html` |
| `wrangler.jsonc`, `.gitignore`, `README.md` | ✅ **Fase 0 y `T2.2`–`T2.3`** | Configuración de activos estáticos para Cloudflare, exclusiones de `content-source/` y `.webp`, y documentación permanente |
| `tools/pdf-extract/` | ✅ **Fase 0 y Fase 2 (`T2.1`–`T2.4`)** | Pipeline aislado (`mupdf ^1.28.6`, `sharp ^0.35.5`, `check-tools.mjs`, `sources.config.mjs`, `catalog.config.mjs`, `anonymization.rules.mjs`, `verify.mjs`, `extract.mjs`, `optimize.mjs`, `validate-content.mjs`, `validate-content.test.mjs`) |
| `docs/scratch/parte1_texto.txt` y `parte1_pages/` | ⚠️ **Temporal local (ignorado en Git)** | Recursos locales de análisis de PARTE 1 excluidos mediante `.gitignore` |

---

## 9. Próximo Paso Recomendado e Instrucciones de Continuación

1. **Autorización explícita de Fase 5 por el Responsable Técnico:** con **Puerta `P4` aprobada el 2026-11-26**, autorizar el inicio de la **Fase 5 (`T5.1`–`T5.3`)**.
2. **Ejecución de Fase 5 (`T5.1`–`T5.3`, solo tras autorización explícita):** cargar `public/content/parte3/module.json` (`5` procedimientos, `12` pasos) y `public/content/parte4/module.json` (`3` procedimientos, `6` pasos), validar el catálogo completo (`19` procedimientos, `41` pasos) con `npm run validate:content` y ejecutar la suite de pruebas integral.
