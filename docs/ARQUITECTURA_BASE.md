# TAXITEL — Arquitectura Base del Proyecto

> **Versión:** 2.3 + `CA-01` + `CA-02` — Arquitectura consolidada con enfoque prioritario **Mobile First (90 % celulares)**
> **Fecha v1.0:** 2026-11-20 · **Fecha v1.1:** 2026-11-21 · **Fecha v2.0 (truncada):** 2026-11-23 · **Fecha v2.1:** 2026-11-24 · **Fecha v2.2:** 2026-11-25 · **Fecha v2.3:** 2026-11-25 · **Enmienda `CA-02`:** 2026-11-30
> **Arquitecto y Planificador actual:** Gemini 4 Neon (sobre base v2.1–v2.2 de Gemini 4 Argon y v1.0–v2.0 de Claude Opus)
> **Ejecutor actual:** Gemini 4 Hydrogen
> **Propietario y autoridad de aprobación:** Responsable Técnico del proyecto Taxitel
> **Estado:** ✅ **ARQUITECTURA TAXITEL v2.3 — AUTORIZADA PARA IMPLEMENTACIÓN LOCAL POR FASES (`DA-32`)**
> ⚠️ **Restricción vigente de despliegue y fuentes:** la autorización `DA-32` habilita la implementación local por fases (deteniéndose en cada puerta `P0`–`P8`); permanecen **bloqueados** cualquier despliegue externo o publicación (`DA-03`, `DA-26`) y el versionado remoto de los 4 PDF (`DA-08`).
> **Fuente de verdad del dominio:** los cuatro documentos PDF originales (51 páginas).
> **Fuente de verdad técnica:** este documento (`docs/ARQUITECTURA_BASE.md` v2.3), sincronizado con [`docs/PROGRESO.md`](PROGRESO.md).
> **Respaldo histórico íntegro de v1.1:** [`docs/historial/ARQUITECTURA_BASE_v1.1.md`](historial/ARQUITECTURA_BASE_v1.1.md) (72 092 bytes, SHA-256 verificado: `3A64425F081C65417231832B66E6E66AD524F4D33308FB354A698EBB9FFBAE56`).

---

### Guía de lectura y contrato de trabajo para el implementador

1. **No tomes decisiones arquitectónicas por tu cuenta.** Todas las decisiones técnicas (`DA-01` a `DA-32`) están auditadas y resueltas en **§19**.
2. **Orden de ejecución:** sigue estrictamente las **9 fases y 34 tareas** de **§17**, respetando cada **Puerta de Validación (`P0` a `P8`)**.
3. **Separación de modos y motores:**
   - **Modo Capacitación (§8.1, §9.2):** enseña paso a paso sobre las **capturas originales** de los PDF utilizando el motor de recorridos.
   - **Modo Exploración / Simulador H-E2 (§8.2–§8.4, §9.3):** interfaz funcional reconstruida en Angular/HTML/SCSS gobernada por la máquina de estados (**31 estados `S01`–`S31` y 70 transiciones `TR-01`–`TR-70` en §13**).
   - **Interactive Product Tour (§9.4):** motor reutilizable (`src/app/tour/`), agnóstico de las reglas de negocio de Taxitel, que guía tanto sobre capturas (Modo Capacitación) como sobre componentes DOM del simulador (Modo Exploración).
4. **Fidelidad y honestidad del dominio:** respeta la clasificación obligatoria (**DOC**, **INF**, **PEN**) definida abajo. El simulador nunca debe presentar un comportamiento `INF` o `PEN` como si fuera una regla confirmada de Taxitel (ver protocolo de simulación segura en **§13.5**).
5. **Protocolo de cambio:** si durante la implementación descubres una imposibilidad técnica, detente, documéntala según **§18.4** y solicita aprobación.

**Leyenda de clasificación obligatoria en todo el documento:**

| Código | Clasificación | Criterio | Tratamiento en Capacitación y Simulador |
|---|---|---|---|
| **DOC** | **DOCUMENTADO** | Aparece explícitamente en el texto o en la captura de al menos un PDF | Se enseña como regla oficial y se ejecuta de forma determinista |
| **INF** | **INFERIDO** | Se deduce razonablemente de las capturas, secuencias o convenciones de UI, pero el PDF no lo afirma | Se permite en navegación/simulación mostrando indicador discreto de comportamiento inferido |
| **PEN** | **PENDIENTE DE VALIDACIÓN** | El PDF no proporciona evidencia suficiente o presenta contradicción | Se registra en el catálogo de vacíos (`RV-01` a `RV-11`, §12.2) y el simulador aplica una transición segura con aviso explícito |

Convención de referencias: `P2·7` = PARTE 2, página 7. `≡` = igualdad exacta comprobada por hash SHA-256 de píxeles.

---

## 0. Control de Cambios y Auditoría Documental

### 0.1 Historial de versiones

| Versión | Fecha | Autor | Resumen de cambios |
|---|---|---|---|
| **1.0** | 2026-11-20 | Claude Opus | Análisis inicial de PARTE 1 (13 páginas). Propuesta de Angular SPA estática sin backend, progreso en `localStorage`, despliegue preliminar en Vercel Hobby, 13 componentes y plan inicial de 4 fases. |
| **1.1** | 2026-11-21 | Claude Opus | Auditoría de PARTE 1: corrección de Angular 19 → Angular 22.3.0; descarte de Vercel Hobby por restricción comercial y recomendación de Cloudflare; separación conceptual entre Modo Capacitación y Modo Exploración; distinción entre render de página y captura extraída; clasificación de 17 transiciones y 20 reglas de PARTE 1; limitaciones de `localStorage`; decisiones abiertas `DA-01` a `DA-16`. |
| **2.0** *(truncada)* | 2026-11-23 | Claude Sonnet / Opus | Análisis técnico y visual de los 4 PDF (51 páginas, 72 imágenes incrustadas, 60 únicas). Creó respaldo `docs/historial/ARQUITECTURA_BASE_v1.1.md`. **Incidente:** la escritura de `docs/ARQUITECTURA_BASE.md` se truncó en la línea 221 (final de `§2.7`), dejando inexistentes las secciones `§3` a `§20` prometidas en su propio encabezado y dejando `docs/PROGRESO.md` sin actualizar (en estado v1.1). |
| **2.1** | 2026-11-24 | Gemini 4 Argon | **Consolidación completa de las 4 PARTES.** Resuelve las 12 contradicciones entre v1.1, v2.0 y `PROGRESO.md` (§0.2); completa las secciones `§3` a `§20` ausentes; verifica los 51 folios y 72 objetos gráficos; especifica el simulador híbrido **H-E2** (§8, §9.3), el motor **Interactive Product Tour** (§9.4), los **31 estados y 70 transiciones** (§13), las **60 reglas de negocio y 11 vacíos de validación** (§12), los **16 contratos TypeScript/JSON** (§10), el plan de **9 fases y 30 tareas** para Sonnet (§17) y la auditoría de las **32 decisiones `DA-01` a `DA-32`** (§19). |
| **2.2** | 2026-11-25 | Gemini 4 Argon | **Auditoría correctiva final de consistencia y seguridad.** (1) Sincroniza el conteo exacto de las 32 decisiones entre ambos documentos (**26 cerradas, 4 pendientes de autorización, 1 pendiente de validación externa y 1 descartada**, §19). (2) Corrige la descripción de `§13.1` de 4 a **5 familias de estados** (`Externo`, `Base`, `Servicio`, `Menú`, `Modal`) y depura la nota de conteo de `§3.1` (28 vistas → 31 estados). (3) Ajusta la agrupación del Módulo 4 a **3 procedimientos** para que la suma de procedimientos de los 4 módulos sea exactamente `6 + 5 + 5 + 3 = 19 procedimientos` (41 pasos) en todas las secciones (`§3.2`, `T5.2`, `PROGRESO.md`). (4) Refuerza la arquitectura de seguridad y privacidad (`RNF-08`, `§14.1`, `§15.2`, `R2`, `DA-03`, `DA-26`, `T8.2`, `§20`): establece que `robots.txt` y `meta noindex` son solo medidas complementarias anti-indexación (no control de acceso), exige **Cloudflare Access (Zero Trust)** o autenticación equivalente antes de exponer cualquier URL externa con las capturas originales no anonimizadas del Modo Capacitación, y diferencia formalmente repositorio Git privado, exclusión de `content-source/` en el build, anti-indexación y control de acceso al sitio desplegado. |
| **2.3** | 2026-11-25 | Gemini 4 Neon | **Auditoría pre-implementación y autorización `DA-32`.** (1) Corrige el conteo global de tareas de `30` a **34 tareas** (`4+4+4+4+3+3+3+5+4 = 34`, `T0.1`–`T8.4`) en portada, `§17` y `§20.1`. (2) Corrige 4 referencias cruzadas rotas (`§3.3 → §3.2`, `§10.16 → §10.2` contrato #16, `§10.8–§10.10 → §10.2` contratos #8–#10, `§2.5 → §2.2.3–§2.2.4`). (3) Corrige el espacio inicial en `'SIMULATE_EXTERNAL_SHORTCUT'` (`§10.2`). (4) Registra la autorización de implementación local `DA-32` (`27 cerradas, 3 pendientes de autorización, 1 pendiente de validación externa, 1 descartada = 32`) y aclara que `DA-08` no bloquea la Fase 0 al mantener los PDF locales ignorados en `.gitignore`. |
| **2.3 + `CA-01`** | **2026-11-26** | **Gemini 4 Neon** | **Enmienda `CA-01` (`DA-26` — Opción B aprobada por el Responsable Técnico).** Conserva intactos los 4 PDF originales y las maestras PNG en `content-source/` (todo `content-source/` excluido de Git en `.gitignore`); autoriza generar las imágenes WebP derivadas en `public/content/parte1..4/img/` con `sharp` aplicando **anonimización determinista** sobre nombres completos, fotografías, placas, direcciones y datos operativos identificables (conservando los controles genéricos de capacitación), manteniendo **Cloudflare Access (`DA-03`)** como requisito obligatorio antes de cualquier publicación externa y aprobando `useAnonymizedNamesInSimulator = true` (`CONDUCTOR DEMO X13`, `PASAJERO DEMO`, `ABC-123`). Decisiones: **28 cerradas, 2 pendientes (`DA-03`, `DA-08`), 1 externa, 1 descartada = 32**. |
| **2.3 + `CA-01` + `CA-02`** *(vigente)* | **2026-11-30** | **Gemini 4 Neon** | **Enmienda `CA-02` (Enfoque Mobile First — 90 % conductores en celular `320–430 px`, Pasos 11–12, Inicio y Menú).** Documenta la discrepancia de numeración ("pasos 11 y 12" = `p1-s11` Mensajes con la central y `p1-s12` Botón de emergencia en `parte1/module.json`; en `§17` la hoja de ruta se organiza en Fases 0–8 y Tareas `T0.1`–`T8.4`) y separa mejoras visuales de decisiones arquitectónicas: (1) `PhoneFrameComponent` adaptativo sin bisel de teléfono dentro de otro teléfono en `< 768 px` (bisel completo desde tablet `≥ 768 px`, mismo componente); (2) selector móvil por pestañas y avance automático tras tocar hotspot en `CaptureStageComponent` para pasos multi-captura como `p1-s11` y `p1-s12`; (3) escenario ampliado de captura limpia en móvil manteniendo `DA-24` (`1.3×`) sin botón extra de zoom ni etiquetas flotantes sobre la captura; (4) soporte reactivo de `window.visualViewport` (`src/app/tour/viewport.utils.ts`) frente a teclados virtuales y hoja compacta del paso a paso (`max 195 px`) para priorizar visibilidad de la imagen; (5) extensión opcional no disruptiva `TourConfig.allowFreeAdvance?: boolean` en `§10.2`; (6) matriz obligatoria de pruebas en `320`, `360`, `390`, `430`, `768` y `1280 px`, distinguiendo navegador/emulador de dispositivos físicos (`Chrome Android`, `Samsung Internet`, `Safari iOS`). |

### 0.2 Diagnóstico de la auditoría sobre v1.1, v2.0 y PROGRESO.md

La inspección forense del workspace realizada el 2026-11-24 identificó **12 contradicciones e inconsistencias estructurales** que quedan resueltas en esta versión 2.1:

| # | Contradicción o problema detectado | Evidencia en los archivos inspeccionados | Resolución aplicada en v2.1 |
|---|---|---|---|
| **A-01** | **Truncamiento severo de `ARQUITECTURA_BASE.md` v2.0:** el encabezado y `§0` declaraban una arquitectura completa de 20 secciones, pero el archivo terminaba abruptamente en la línea 221 (`§2.7`, 26 241 bytes). | `ARQUITECTURA_BASE.md` tenía solo 221 líneas; las referencias a `§3`, `§3.3`, `§6`, `§6.4`, `§7`, `§8`, `§9`, `§10`, `§12`, `§13`, `§15`, `§17`, `§18`, `§19`, `§20` apuntaban a secciones inexistentes. | Se redactan íntegramente las 21 secciones (`§0` a `§20`) verificando que cada referencia cruzada exista y coincida. |
| **A-02** | **Desincronización total con `PROGRESO.md`:** mientras `ARQUITECTURA_BASE.md` declaraba v2.0 (2026-11-23) con las 4 partes analizadas, `PROGRESO.md` seguía en v1.1 (2026-11-21) con PARTES 2–4 pendientes. | `PROGRESO.md` líneas 3–28 y 100–144. | Se actualiza `PROGRESO.md` a la versión 2.1 (2026-11-24) reflejando exactamente el estado real del análisis y manteniendo la implementación como pendiente. |
| **A-03** | **Error en el hash citado del respaldo histórico v1.1:** el encabezado de v2.0 citaba `SHA-256 3A64425F…FAE56`. | `Get-FileHash docs/historial/ARQUITECTURA_BASE_v1.1.md` devuelve `3A64425F081C65417231832B66E6E66AD524F4D33308FB354A698EBB9FFBAE56` (termina en `BAE56`, no `FAE56`), idéntico al archivo v1.1 del 2026-11-21 (72 092 bytes). | Se corrige el hash en el encabezado y en `PROGRESO.md`; se preserva intacto el archivo histórico. |
| **A-04** | **Dualidad incompatible en el Modo Exploración (`E1` vs. `H-E2`):** v1.1 (`§8.3` y `DA-04`) recomendaba preliminarmente `E1` (prototipo sobre capturas estáticas), mientras `§0` de v2.0 declaraba elegido `H-E2` sin incluir su especificación. | `ARQUITECTURA_BASE_v1.1.md` línea 506 vs. `ARQUITECTURA_BASE.md` v2.0 línea 30. | Se evalúan formalmente `E1`, `E2` y `H-E2` en **§8.2**; porque las PARTES 2, 3 y 4 contienen formularios dinámicos (negociación `−/+`, llenado de vales con listas `+/✕`, casillas de recarga, filtros e interruptor de Modo Nocturno) imposibles de simular con capturas estáticas, se cierra la decisión en **H-E2** y se marca `E1` como descartada para el simulador (`DA-04`, `DA-18`). |
| **A-05** | **Sustitución no documentada de componentes del Modo Capacitación:** v1.1 (`§9.1–9.2`) definía `StepViewerComponent`, `InstructionPanelComponent`, `StepNavigationComponent` y `ProgressBarComponent`; v2.0 (`§0`) anunciaba su sustitución por el motor *Interactive Product Tour* sin detallarla. | `ARQUITECTURA_BASE_v1.1.md` líneas 530–570 vs. `ARQUITECTURA_BASE.md` v2.0 línea 30. | En **§9.2 y §9.4** se define la relación exacta: `TrainingPlayerComponent` y el lienzo `ScreenCaptureComponent` + `HighlightOverlayComponent` + `HotspotLayerComponent` se mantienen, mientras que la tarjeta explicativa, la botonera Anterior/Siguiente/Omitir/Finalizar y el indicador de progreso pasan a ser provistos por el motor unificado `TourEngine` (`TourTooltipComponent`, `TourOverlayComponent`, `TourProgressComponent`), evitando duplicar controles entre ambos modos (`DA-19`). |
| **A-06** | **Confusión entre extracción experimental y recursos de producción:** en la ejecución 3 se extrajeron los 72 objetos PNG en una carpeta temporal fuera del proyecto (`<appDataDir>/brain/.../scratch/extract_test/`), mientras la v1.1 afirmaba que no se había extraído ninguna captura individual. | Carpeta `scratch/extract_test` (72 archivos PNG) vs. `APLICATIVO/` (donde no existen `content-source/` ni `public/content/`). | En **§7.1** y en `PROGRESO.md` se separan 6 estados: la extracción **experimental** (72/72 objetos) está completada y demostró la viabilidad técnica; la extracción **de producción** en el proyecto (`content-source/` y `public/content/`) está **pendiente** (Fase 2, Tareas `T2.1`–`T2.4`). |
| **A-07** | **Discrepancia en el número de imágenes de PARTE 1:** v1.0 indicaba 13 imágenes; v1.1 indicaba 15 capturas + 1 logo (16); el análisis de objetos PDF reportó 17. | `images_parte1.json` y `embedded_images_index.json`: la página `P1·2` tiene **2** objetos de imagen superpuestos (`466×896` y `458×894`). | Se documenta el conteo exacto de objetos PDF en **§2.1 y §7.2**: PARTE 1 tiene **17 objetos incrustados** (1 logo en `P1·1` + 16 objetos de captura, de los cuales `P1·2#1` y `P1·2#2` corresponden al escritorio Android y se consolidan en una captura útil). |
| **A-08** | **Estado de las marcas rojas (`R5` / `DA-06`):** v1.1 dejaba pendiente determinar si los recuadros y flechas rojas eran vectores superpuestos o píxeles incrustados. | `images_parte1..4.json` muestran `redStroke: 0, redFill: 0` en las 51 páginas; las imágenes extraídas en `extract_test/` contienen las marcas en sus propios píxeles. | Queda demostrado (`DOC` técnico) que **todas las marcas rojas están rasterizadas en los píxeles de las capturas**. Se cierra `DA-06` con la política de no duplicar resaltados sobre marcas existentes y jamás retocar píxeles. |
| **A-09** | **Páginas aplanadas no contempladas en v1.1:** se asumía que todas las páginas tenían capturas extraíbles como objetos independientes. | `images_parte2.json` y `images_parte3.json`: `P2·4` (`1451×746`), `P3·2` (`1440×807`), `P3·3` (`1198×673`), `P3·4` (`1200×672`), `P3·5` (`1198×676`) y `P3·20` (`1451×746`) son un único bitmap de diapositiva completa; `P3·14` y `P4·1` no tienen objetos de imagen (`imgs=0`). | En **§7.2 y §7.3** se especifica el método mixto: `method: "embedded"` para capturas independientes y `method: "crop"` con coordenadas deterministas para las 5 diapositivas únicas aplanadas (`P2·4`, `P3·2`, `P3·3`, `P3·4`, `P3·5`). |
| **A-10** | **Duplicación entre PARTE 3 (`p. 14–20`) y PARTE 4 / PARTE 2:** no estaba resuelto cómo estructurar los módulos sin hacer repetir al conductor las mismas pantallas dos veces. | `dupes.mjs`: las 8 imágenes de `P4·2–6` tienen exactamente los mismos hashes SHA-256 que `P3·15–19`; `P3·20` tiene el mismo hash (`cef0370f10f4`) que `P2·4`. | Se cierra en **§3.2** y `DA-17`: el Módulo 3 cubre el Menú Hamburguesa (`P3·1–13`) y el Módulo 4 cubre Vales Corporativos (`P4·1–6` ≡ `P3·14–19`), manteniendo en el Módulo 3 una referencia cruzada trazable a `P3·14–20` sin duplicar pasos ni archivos de imagen. |
| **A-11** | **Promesa de "31 estados y ~70 transiciones" sin tabla ni diagrama:** v2.0 citaba esas cifras en `§0` pero no incluía la sección `§13`. | Ausencia de `§13` en `ARQUITECTURA_BASE.md`. | En **§13** se construyen y verifican exactamente **31 estados (`S01` a `S31`)** y **70 transiciones (`TR-01` a `TR-70`)**, cada una con estado inicial, evento, condición, acción, estado final, evidencia `Doc·Pág` y clasificación `DOC/INF/PEN`. |
| **A-12** | **Promesa de decisiones `DA-01` a `DA-32` sin catálogo:** v1.1 tenía `DA-01` a `DA-16` pendientes y v2.0 mencionaba `DA-17` a `DA-32` sin definirlas. | Ausencia de `§19` en `ARQUITECTURA_BASE.md`. | En **§19** se auditan individualmente las 32 decisiones (`DA-01` a `DA-32`), cerrando las decisiones técnicas y aislando las autorizaciones externas del responsable técnico. |

---

## 1. Objetivo y Alcance del Proyecto

### 1.1 Definición del producto

Desarrollar una **aplicación web interactiva de capacitación** para que los conductores de **Taxitel** (Arequipa, Perú) aprendan a utilizar la aplicación móvil de conductor (**Taxitel Conductor**, versión mostrada `5.1.1`) sin riesgo operativo.

El producto combina dos experiencias complementarias bajo una misma arquitectura frontend:

1. **Modo Capacitación (Guiado sobre capturas originales):** recorrido paso a paso donde el conductor visualiza las capturas reales extraídas de los manuales PDF de Taxitel, lee explicaciones claras, identifica controles mediante resaltados visuales y realiza prácticas guiadas tocando zonas interactivas (*hotspots*) con retroalimentación inmediata.
2. **Modo Exploración (Simulador funcional H-E2 + Recorridos interactivos):** réplica funcional y segura de la interfaz móvil de Taxitel gobernada por una máquina de estados finitos. Permite tanto practicar libremente (cambiar de estado, negociar tarifas con `−`/`+`, aceptar o rechazar servicios y vales corporativos, llenar el formulario de vales digitales, consultar historial, vuelos, claves y simular recargas de saldo) como ejecutar recorridos guiados (*Interactive Product Tours* al estilo Canva) directamente sobre los componentes vivos del simulador.

**Lo que NO es el producto:**
- No es un visor de PDF ni un carrusel pasivo de diapositivas.
- No se conecta a los servidores productivos de Taxitel, no envía alertas reales de emergencia (`A50`), no procesa cobros ni recargas reales y no transmite ubicación GPS.

### 1.2 Alcance del MVP (Versión 1.0 del software)

| Incluido en el MVP (v1) | Excluido del MVP (diferido a v2 solo si se cumplen condiciones de §6.4) |
|---|---|
| 4 módulos de capacitación completos que cubren las 51 páginas de los 4 PDF | Backend Java Spring Boot y base de datos PostgreSQL |
| Motor reutilizable *Interactive Product Tour* (pasos explicativos, prácticos y condicionales) | Autenticación de conductores, cuentas de usuario y control de sesiones reales |
| Modo Capacitación sobre capturas originales con trazabilidad por documento y página | Seguimiento centralizado de progreso, reportes administrativos o certificados verificables |
| Modo Exploración con Simulador H-E2 (31 estados, 70 transiciones, soporte tema claro y modo nocturno) | Integración en vivo con APIs de vuelos (AQP), Waze, Google Maps, Yape o pasarelas de pago |
| Persistencia local del progreso en `localStorage` detrás del contrato abstracto `ProgressStore` | Locución de audio / voz en off y empaquetado PWA offline con Service Worker (`DA-15`) |
| Pipeline local de extracción, recorte, optimización WebP, manifiesto SHA-256 y validación JSON | Edición de contenidos desde un panel CMS web |

### 1.3 Glosario oficial del dominio Taxitel (extraído de los 4 PDF)

| Término | Significado operativo en Taxitel | Clasif. | Evidencia |
|---|---|---|---|
| **Aplicativo / Conductor** | Aplicación móvil Android para conductores de Taxitel (ícono rotulado `Conductor`) | **DOC** | `P1·2`, `P3·2` |
| **Unidad** | Código interno del vehículo del conductor (ejemplo en capturas: `X13`, `TOYOTA PRIUS - BLANCO`, placa `1DD-EDD`) | **DOC** | `P3·2`, `P3·3` |
| **Diamante** | Cliente / pasajero del servicio de taxi | **DOC** | `P3·7` (clave #4), `P2·11` |
| **Ángel** | Operadora de la central Taxitel | **DOC** | `P3·7` (clave #2) |
| **Cielo 1 / Cielo 3** | Oficinas de Taxitel (`OFICINA = CIELO 1` en tabla; `CIELO 3 = OFICINA 3` en texto) | **DOC** | `P3·7` |
| **A50** | Botón de acción rápida durante un servicio para enviar una alerta de emergencia | **DOC** | `P1·9`, `P2·8` |
| **Chat Base** | Botón de acceso directo al chat de mensajes con la operadora | **DOC** | `P1·9`, `P2·9` |
| **Servicio de calle** | Estado azul y modalidad en que el conductor toma un pasajero que levanta la mano en la vía pública y acuerda el precio verbalmente | **DOC** | `P1·5`, `P1·7–10` |
| **Cotización** | Propuesta de tarifa enviada por el conductor (ajustada con `−` y `+`) mientras espera aceptación del cliente | **DOC / INF** | `P2·5`, `P2·6` |
| **En sitio** | Confirmación de que la unidad llegó al punto de recojo del cliente | **DOC** | `P2·7`, `P3·15` |
| **Vale corporativo** | Servicio empresarial identificado con ícono/panel amarillo cuyo cobro se registra mediante un vale digital y luego se liquida en "Cobrar vales" | **DOC** | `P3·10`, `P3·15–19`, `P4·1–6` |
| **Recarga (Cobrar vales)** | Operación donde el conductor selecciona vales confirmados para abonarlos a su `SALDO ACTUAL`, sujeta a comisión (2 % mostrada con 50 servicios) | **DOC** | `P3·9–12` |

---

## 2. Análisis Exhaustivo de los Cuatro PDF (51 Páginas)

### 2.1 Método y evidencia técnica verificada

Los cuatro documentos PDF originales residen en el directorio de archivos adjuntos del entorno (`C:\Users\JORGE\.gemini\antigravity\brain\0a83ba60-4879-4cd9-82ec-c3f6758eeb74\.user_uploaded`). Mediante scripts de inspección con `mupdf` (`analyze.mjs` y `dupes.mjs`) e inspección visual directa de las páginas renderizadas se verificaron los siguientes parámetros físicos:

| Documento | Nombre lógico | Archivo físico en `.user_uploaded` | Bytes | Páginas | Dimensiones (pt) | SHA-256 verificado del PDF | Objetos de imagen incrustados |
|---|---|---|---:|---:|---|---|---:|
| **PARTE 1** | `PARTE_1.pdf` | `media_1795206377310_cea06a59.pdf` | 851 462 | 13 | 720 × 405 (16:9) | `b5ffc1b4e34c5516fbd6373f0231f16cf83d2246a4fd27bd9fece9a259fe8a6d` | 17 |
| **PARTE 2** | `Parte_2_ok.pdf` | `media_1795206377310_188e6014.pdf` | 732 858 | 12 | 720 × 405 (16:9) | `6247462bd701a90700f52284c88924fbdca3fcf2fbca3da5bc7649253b684e23` | 18 |
| **PARTE 3** | `PARTE_3_ok.pdf` | `media_1795206377486_3a325359.pdf` | 1 480 035 | 20 | 720 × 405 (16:9) | `9181beaf44ca8033e9bdd9779296a89fb88c61b185aff518efc7b4c872cc6535` | 29 |
| **PARTE 4** | `PARTE_4_ok.pdf` | `media_1795206377306_eb2768be.pdf` | 265 762 | 6 | 720 × 405 (16:9) | `33046037d4bd9ddfb777f86fc3c2a29af16d35de63f5a83e2f1073790f3b76a8` | 8 |
| **TOTAL** | — | 4 archivos PDF | **3 330 117** | **51** | — | — | **72** (60 únicos) |

**Nueve hallazgos técnicos determinantes (`H1`–`H9`):**

| ID | Hallazgo verificado | Evidencia técnica | Impacto directo en la arquitectura |
|---|---|---|---|
| **H1** | Existen **72 objetos de imagen incrustados** en total, de los cuales **60 son únicos** por contenido de píxeles y **12 son duplicados exactos**. | `embedded_images_index.json` (comparación SHA-256 del bitmap PNG sin pérdida). | El manifiesto de imágenes deduplica mediante la propiedad `duplicateOf` (§7.2) para no publicar archivos repetidos. |
| **H2** | **Cero trazados vectoriales rojos** (`redStroke=0`, `redFill=0`) en las 51 páginas. Todos los recuadros rojos, flechas y números manuscritos (`1`, `2`) están **rasterizados dentro de los píxeles** de las imágenes incrustadas. | Inspección del flujo de operadores PDF con `mupdf.Device` y visualización de PNG extraídos (`p1_pg08_1.png`, `p2_pg08_1.png`). | Cierra `DA-06`: no es posible "apagar" las marcas del PDF sin retocar píxeles. El motor de resaltados añade *pulso/halo/etiqueta* alineados con la marca existente sin dibujar un segundo borde rojo desfasado (§7.4). |
| **H3** | En 44 de las 51 páginas, las capturas de pantalla de la app son **objetos de imagen independientes** (resoluciones entre `198×386` y `471×896` px) separadas del texto de la diapositiva. | `images_parte1..4.json`. | Permite extracción directa sin pérdida (`method: "embedded"`) para la gran mayoría de los pasos. |
| **H4** | Cinco páginas con contenido único (`P2·4`, `P3·2`, `P3·3`, `P3·4`, `P3·5`) y una página duplicada (`P3·20 ≡ P2·4`) fueron exportadas en el PDF como **una sola imagen aplanada de diapositiva completa** (`1198×672` a `1451×746` px) que incluye el texto lateral y las capturas. Además, `P3·14` y `P4·1` son portadas de solo texto (`imgs=0`). | `images_parte2.json` (`p4`) e `images_parte3.json` (`p2..p5, p14, p20`). | El texto de `P3·2–5` no aparece en la extracción de texto plano del PDF; fue leído visualmente de las imágenes. Para obtener las capturas individuales de `P3·2–5` se requiere recorte por coordenadas (`method: "crop"`, §7.2). |
| **H5** | Las capturas originales tienen **baja resolución nativa** (ancho típico `253`–`470` px). | `embedded_images_index.json`. | Regla visual obligatoria (`RNF-03`, §7.4): mostrar las capturas dentro de una carcasa de teléfono a tamaño nativo o con ampliación máxima de `1.3×` para evitar pixelado. |
| **H6** | **PARTE 4 (`P4·1–6`) está contenida íntegramente al final de PARTE 3 (`P3·14–19`)**, con exactamente los mismos textos y los mismos 8 objetos de imagen bit a bit. Asimismo, `P3·20` es copia exacta de `P2·4`, y `P1·6` es copia exacta de `P2·3`. | Hashes idénticos: `36d552c671c1`, `092b69a31aab`, `e9e6cdd729f5`, `4796bfb328d6`, `0a3bd0d713e5`, `812e0562a155`, `0a496ed87606`, `ecccf08d8ce8`, `cef0370f10f4`, `187bb7b92b14`. | El Módulo 3 se delimita al Menú Hamburguesa (`P3·1–13`) y el Módulo 4 a Vales Corporativos (`P4·1–6`, registrando `P3·14–19` como fuente secundaria equivalente). |
| **H7** | Varias páginas contienen **múltiples capturas o fragmentos compuestos**: p. ej., `P3·10` y `P3·11` superponen un parche de encabezado (`414×184`, hash `90acd41106ca`) sobre la captura de `Cobrar vales` (`335×652`, hash `4e736572771f`); `P3·18`/`P4·5` incluye una captura aparte del campo `Nota adicional` (`352×137`); `P2·12` apila 3 objetos (`256×491`, `256×487`, `280×540`). | `embedded_images_index.json` entradas `P3p10#2/#3`, `P3p18#2`, `P2p12#1..#3`. | El script `extract.mjs` debe componer o seleccionar la capa final visible cuando una captura del PDF está formada por un bitmap base más un parche superpuesto (§7.3). |
| **H8** | Coexisten **dos temas visuales** de la aplicación Taxitel: **Modo Claro** (predominante en PARTE 1 y PARTE 2) y **Modo Nocturno / Oscuro** (predominante en PARTE 3 y PARTE 4), conmutables desde el menú lateral (`P3·13`). | `P1·3–13`, `P2·2–12` (fondo blanco) vs. `P3·2–19`, `P4·2–6` (fondo azul oscuro `#1B2234` aprox.). | El Simulador H-E2 implementa variables CSS de tema (`data-theme="light" | "dark"`) conmutables en tiempo real desde la opción `Activar/Desactivar Modo Nocturno` del menú lateral (§8.4). |
| **H9** | Las capturas de PARTE 2 y PARTE 3 contienen **datos personales e identificadores reales** (nombres completos del conductor y del pasajero, fotografía, placa `1DD-EDD`, direcciones y mensajes operativos). | `P2·7–12`, `P3·2–4`, `P3·15–19`. | Obliga a aplicar la política de privacidad y acceso restringido por defecto de **§14.1** y la autorización `DA-03`/`DA-26`. |

### 2.2 Análisis independiente por documento

#### 2.2.1 PARTE 1 — "Capacitación del uso del aplicativo" (13 páginas)
- **Propósito:** enseñar el ingreso inicial a la aplicación, los tres estados operativos del conductor, la visualización básica de la lista de viajes, el flujo completo de un **Servicio de Calle** y los dos botones laterales de la barra inferior (Chat con operadora y Alerta de emergencia).
- **Flujo pedagógico:** Portada (`P1·1`) → Escritorio Android con ícono `Conductor` (`P1·2`) → Pantalla roja `NO DISPONIBLE` (`P1·3`) → Botón central naranja `⇄` y diálogo `Cambiar estado:` (`P1·4`) → Opción `Disponible` (`P1·5`) → Lista de viajes en zona `SEMIRURAL PACHACUTEC` (`P1·6`) → Opción `Servicio de Calle` (`P1·7`) → Pantalla azul `SERVICIO DE CALLE` con botón `Iniciar servicio` y ejemplo de acuerdo verbal de S/ 12 al óvalo del Avelino (`P1·8`) → Pantalla `Servicio` en curso con `A50`, `Chat Base`, `Servicio de calle`, `EFECTIVO` y botón rojo `FINALIZAR` (`P1·9`) → Pantalla de precio sugerido `EFECTIVO S/ 6.50` con pasos manuscritos `1` y `2` hacia `COMPLETAR SERVICIO` (`P1·10`) → Botón inferior izquierdo `💬` y pantalla `Mensajes` con la operadora (`P1·11`) → Botón inferior derecho `⚠` y pop-up `¿Deseas enviar alerta de emergencia?` (`P1·12`) → Diálogo `¿Seguro desea finalizar este servicio?` (`Cancelar` / `Sí, finalizar`) superpuesto a la pantalla de precio sugerido (`P1·13`).
- **Consolidación respecto a v1.1:** todas las correcciones de `§2.3` (17 objetos de imagen, marcas incrustadas, resolución de `T03`, `T05`, `T17`, `R12`, `R13`, `R20` gracias a PARTES 2 y 3) quedan integradas. Se ratifica reordenar didácticamente `P1·13` inmediatamente después de `P1·10` en el Módulo 1 (`DA-07`), conservando `source.page = 13`.

#### 2.2.2 PARTE 2 — "PARTE 2 – REALIZAR UN VIAJE" (12 páginas)
- **Propósito:** enseñar el flujo completo de un servicio solicitado a través del aplicativo cuando el conductor está en estado `Disponible`, incluyendo la interpretación de distancias, la negociación del precio (cotización), la llegada al punto de recojo (`EN SITIO`), las herramientas durante el servicio (`A50`, `Chat Base`, `Información` / `Cancelar viaje`), el inicio con el pasajero a bordo y la finalización en el destino.
- **Hallazgos página por página:**
  - `P2·1`: Portada con título y logo Taxitel.
  - `P2·2`: Diálogo `Cambiar estado:` con `Disponible` enmarcado en rojo y flecha roja ("Cuando estamos en la posición de Disponible").
  - `P2·3`: Lista de viajes idéntica a `P1·6` ("Paso 1 - Es cuando nos llegan los servicios, podremos visualizarlos").
  - `P2·4`: Diapositiva aplanada `PUNTO IMPORTANTE` sobre una tarjeta (`JUNIN MZ.5 - LT.1 [SEMIRURAL PACHACUTEC] 0 mtrs.` → `AEROPUERTO DE AREQUIPA ... 7.3 Kms.`, `★ 4.99`, `S/ 15.00`). Flecha fucsia superior: *"Esta es la distancia desde el punto donde se encuentra la unidad a donde esta el cliente."* Flecha azul inferior: *"Esta distancia es desde el punto de recojo donde el esta el cliente al punto destino"*.
  - `P2·5`: Dos capturas ("Paso 2"): a la izquierda, tarjeta de servicio (`JUNIN 405`, `30 mtrs.`, `7.3 Kms.`, `★ 4.99`, ícono `Yape`, `S/ 20.00`); a la derecha, pantalla `← Datos del servicio` con origen `JUNIN MZ.5 - LT.1`, destino `AEROPUERTO DE AREQUIPA`, mapa de Google con marcador verde del cliente (`10 mtrs.`), ícono del auto y bandera de destino, controles de negociación `−`, importe `S/ 21.50`, `+` y botón verde `ACEPTAR` ("podemos negociar con el 'menos' y el mas y le damos aceptar. Para enviar nuestro precio").
  - `P2·6`: Pantalla de espera de cotización (corresponde al Paso 3 omitido en la numeración del PDF): mapa 3D con auto, marcador verde del pasajero, marcador rojo de destino, escudo verde Taxitel, botón rojo superior derecho `Cancelar`, barra de progreso verde, texto `"Esperando respuesta del cliente..."` y `"Conductores en cotización 1"`.
  - `P2·7`: Pantalla de servicio aceptado rumbo al origen ("Paso 4 - Cuando llegamos al punto, estamos en el lugar, le damos en sitio"): encabezado `"Origen:"` con botones circulares de **Waze** (azul) y **Google Maps** (blanco), dirección `Junin Mz.5 - Lt.1 [SEMIRURAL PACHACUTEC]`, etiqueta con huella `"SERVICIO PET FRIENDLY"`, barra intermedia de 3 botones (`A50`, `Chat Base`, `Información`), ficha del cliente (`CRHISTIAN`, foto, botón azul de llamada telefónica `📞`), método de pago (`YAPE` con logo morado y monto `S/ 20.00`) y botón azul principal `EN SITIO`.
  - `P2·8`: Dos capturas sobre la pantalla de origen: a la izquierda `A50` enmarcado en rojo; a la derecha el pop-up `¿Deseas enviar alerta de emergencia?` (`Cancelar` / `Enviar`). Documenta explícitamente que `A50` es el botón de emergencia durante el viaje.
  - `P2·9`: Dos capturas: `Chat Base` enmarcado en rojo a la izquierda y pantalla `← Mensajes` a la derecha. Documenta que `Chat Base` abre el chat con la operadora.
  - `P2·10`: Dos capturas: botón `Información` enmarcado en rojo a la izquierda; a la derecha, pantalla `← Información del viaje` con tarjeta `"Ir por:"` (`CRHISTIAN ZIEGLER PACORI PAUCAR`, `Servicio APP - [04:07 PM]`, botón morado de teléfono), tarjeta `"Origen:"` (`Junin Mz.5 - Lt.1 [Semirural Pachacutec]` y botón rojo **`Cancelar viaje ✕`**), tarjeta `"Destino:"` (`Aeropuerto de Arequipa...`) y borde superior de `"Tarifa:"`.
  - `P2·11`: Pantalla `"Origen:"` tras haber presionado `EN SITIO` ("Paso 5 - Nos aparecerá 'Iniciar servicio', lo debemos de apretar cuando nuestro diamante este en la unidad. Cuando el nos diga 'Vamos a nuestro destino'"): el botón inferior ahora es verde `INICIAR SERVICIO` (en esta captura de ejemplo el pago figura como `EFECTIVO S/ 16.00`).
  - `P2·12`: Pantalla `"Destino:"` ("Paso 6 - Una vez llegado a nuestro destino. Le apretamos al botón de FINALIZAR"): el encabezado cambia a `"Destino:"` mostrando `Aeropuerto de Arequipa (Aeroexpreso - Arequipa Airport Shuttle) [AEROPUERTO]`, se mantienen los botones Waze/Maps, la fila `A50 / Chat Base / Información`, los datos del pasajero (`CRHISTIAN`, `YAPE S/ 9.50`) y el botón inferior cambia a rojo `FINALIZAR`.

#### 2.2.3 PARTE 3 — "Parte 3 – Boton hamburguesa – donde esta informacion" (20 páginas)
- **Propósito:** enseñar todas las secciones del menú lateral (botón hamburguesa `☰`) en páginas `1–13`, e incluir al final (`14–19`) el módulo de Vales Corporativos y (`20`) el recordatorio de `PUNTO IMPORTANTE`.
- **Hallazgos página por página (`P3·1` a `P3·13` — Menú Hamburguesa):**
  - `P3·1`: Portada con título y logo.
  - `P3·2` *(imagen de página completa `1440×807`, sin texto PDF extraíble)*: texto a la izquierda *"Cuando ingresamos al botón de hamburguesa / Nos saldrá las opciones"*. Captura central: pantalla principal en **modo oscuro** con barra superior verde (`☰` enmarcado en rojo, `SEMIRURAL PACHACUTEC`, `2 Vehículos`), cuerpo `"En espera de solicitudes de taxi"` con logo Taxitel y barra inferior (`💬`, `⇄`, `⚠`). Captura derecha: **menú lateral desplegado** mostrando avatar Taxitel, nombre `JORGEE YUCRAA CALL`, unidad `X13`, pastilla verde `DISPONIBLE` (en páginas `5, 6, 9, 12, 13` aparece en rojo `NO DISPONIBLE`), calificación `★ 4.97`, franja verde **`SALDO ACTUAL: S/ 480.75`**, lista de 8 opciones (`Perfil`, `Historial`, `Llegadas`, `Informes`, `Recargas`, `Comentarios`, `Desactivar Modo Nocturno`, `Información importante`), botón rojo `CERRAR SESIÓN` y pie `Versión 5.1.1`.
  - `P3·3` *(imagen aplanada `1198×673`)*: *"Cuando le damos a Perfil nos sale nuestros datos"*. Muestra `Perfil` enmarcado en el menú y la pantalla `← Perfil`: tarjeta superior con `JORGEE YUCRAA CALL`, `TOYOTA PRIUS - BLANCO`, placa `1DD-EDD`, `Unidad: X13`; sección `Evaluación: 15 (Última actualización 15/10/2022)`; sección `Calificación: 4.97` con barras horizontales de 5 a 1 estrellas y `"140 calificaciones - 267 viajes"`; fila `"F. Vencimiento seguro: 12 febrero 2026"` (en rojo); enlace `"Ver calificaciones y reseñas >"`; interruptor verde activo `"Visualizar solicitudes de envíos"`.
  - `P3·4` *(imagen aplanada `1200×672`)*: *"Cuando seleccionamos Historial nos saldrá los viajes que hicimos. ,cuando hacemos click en desde o hasta saldrá un calendario."* Muestra `Historial` enmarcado y dos capturas de `← Historial`: arriba a la derecha tiene el interruptor `"Sólo Vales"` (apagado en la captura central, encendido en verde en la captura derecha) y campos de fecha `Desde` (`13/10/2026`) y `Hasta` (`13/11/2026`). Con `"Sólo Vales"` apagado se listan todos los viajes (incluyendo uno con etiqueta roja `Cancelado`); con `"Sólo Vales"` encendido se filtra mostrando únicamente el viaje con etiqueta verde `VALE PAGADO` (`02/11/2026 - 04:29 PM`).
  - `P3·5` *(imagen aplanada `1198×676`)*: *"Cuando le damos a llegadas , nos sale todas las llegadas de aviones en tiempo real"*. Muestra `Llegadas` enmarcado y la pantalla `← Llegadas`: título `"Aeropuerto internacional de Arequipa Rodríguez Ballón (AQP) — Panel de llegadas en vivo"`, pestañas `Salidas` y `Llegadas` (activa con subrayado naranja), `"Hora local: 14:53:03"`, selectores de fecha (`13 nov 2026`), hora (`14:00`) y botón naranja `>`, botón `"↑ Vuelos anteriores"` y tarjetas de vuelos (`14:35 LIM LA2043 LATAM Airlines Chile Estimado`, `14:35 LIM LP2043 LATAM Airlines Peru Estimado 14:28`).
  - `P3·6`: *"Cuando seleccionamos la parte de informes. Nos sale. 1- Claves 2- Normas de Conducta."* Muestra `Informes` enmarcado y la pantalla `← Informes` con las dos filas numeradas en rojo `1` (`Claves >`) y `2` (`Normas de Conducta >`).
  - `P3·7`: *"1 - Si seleccionamos Claves nos saldrá"*. Lista en texto 9 claves más usadas y muestra dos capturas de `← Claves`: la primera con la tabla `CLAVES` (`Nro. | Clave | Descripción`, filas 1 a 11: `1 OFICINA CIELO 1`, `2 ANGEL OPERADORA`, `3 T.U. UBICACION DE LA UNIDAD`, `4 DIAMANTE CLIENTE`, `5 ITO. RECESO`, `6 O.P. OPERATIVO POLICIAL`, `7 N.G. PRECIO NEGOCIABLE`, `8 P.C. PRECIO PACTADO`, `9 TURBO RAPIDO`, `10 POR LINEA CUANDO TIENE LLAMADA`, `11 LINEA BAJA OPERADORA OCUPADA`); la segunda con la tabla `Zonas de Trabajo` (`Nro. | Zonas de Trabajo | Dirección`, zonas `ZONA 1 CERCADO` a `ZONA 11 CIUDAD BLANCA / ISRAEL`).
  - `P3·8`: *"2- En caso seleccionemos normas de conducta. Nos saldrá las"*. Pantalla `← Normas de Conducta` con logo Taxitel, etiqueta `Periodo 2026 – 2027`, banner verde `MANUAL DE CONDUCTA — Normas de Conducta para Conductores de Taxitel (2026–2027)`, campo `"Buscar por palabra clave (ej. uniforme, celular)"` y 5 botones/chips de filtro: `Objetivo` (activo en verde), `Leves (12)`, `Graves (28)`, `Muy Graves (17)` y `Consecuencias y Final`.
  - `P3·9`: *"Cuando seleccionamos la sección Recargas, nos sale la Pagos y recargas. Entre esas opciones esta Recargas (1) y Mis movimientos (2)"*. Muestra `Recargas` enmarcado en el menú y la pantalla `✕ Pagos y recargas` con `+ Recargas >` (`1`) y `Mis movimientos >` (`2`).
  - `P3·10`: *"Si seleccionamos la opción 1. Recargas. Nos saldrá los servicios en los últimos 7 días y mis vales para poder seleccionar para hacer una recarga"*. Muestra dos estados de `← Cobrar vales`:
    - Izquierda (sin vales, tema oscuro): tarjetas superiores `"Total vales confirmados S/ 0.00 Disponible para recargar"` y `"Servicios en los últimos 7 días: 9"`, mensaje central `"No tienes vales confirmados en los últimos 15 días."`, `"Total seleccionado S/ 0.00"`, botones `Cancelar` y `RECARGAR` (deshabilitado/atenuado).
    - Derecha (con vales, tema claro, compuesta por imagen base + parche superpuesto `414×184` que muestra `"Servicios en los últimos 0 días: 50 / Comision 2%"` junto a `"Total vales confirmados S/ 270"`): tabla `DETALLE | MONTO (S/)` con casillas de verificación (el primer vale de `27/08/2026 - 11:23 AM KOMATSU MITSUI Semirural Pachacutec → Adepa S/ 54.00` está marcado en verde y enmarcado en rojo; debajo hay vales de `S/ 63.00`, `S/ 72.00`, etc.), `"Total seleccionado: S/ 54.00"` y botones `Cancelar` / `RECARGAR`.
  - `P3·11`: *"LOGICA DE COMO SE ENTRA AL 2 %"*. Explica que el contador de servicios lee una **ventana móvil exacta de 7 días hasta la hora actual** (ejemplo: del jueves 5 de noviembre a las 11 am al jueves 12 de noviembre a las 11 am; si entra el viernes 13 a las 7 am, lee desde el viernes 6 a las 7 am) y que *"si en ese número es mas de 50 viajes, baja su porcentaje"*.
  - `P3·12`: *"Cuando le damos recargar entonces nos saldrá recarga exitosa. y se vera reflejado en nuestro saldo."* Muestra a la izquierda el modal `"RECARGA EXITOSA"` con check verde y botón `ACEPTAR` sobre `Cobrar vales`, y a la derecha el menú lateral con `SALDO ACTUAL: S/ 480.75` enmarcado en rojo.
  - `P3·13`: *"Si seleccionamos ,se nos pondrá en el aplicativo para poner en modo claro."* Muestra lado a lado el menú lateral oscuro con `"Desactivar Modo Nocturno"` enmarcado en rojo y el menú lateral en modo claro (encabezado y pie verdes, fondo blanco) donde la opción cambia a `"Activar Modo Nocturno"`.
  - `P3·14` a `P3·19`: Duplicado exacto de PARTE 4 (`P4·1–6`).
  - `P3·20`: Duplicado exacto de `P2·4` (`PUNTO IMPORTANTE`).

#### 2.2.4 PARTE 4 — "PARTE 4 – REALIZAR VALES CORPORATIVOS" (6 páginas)
- **Propósito:** enseñar el ciclo completo de un servicio pagado con **Vale Corporativo**, desde la recepción de la oferta amarilla hasta el llenado del formulario de vale digital, la calificación obligatoria al pasajero y el cierre del servicio.
- **Hallazgos página por página (`P4·1` a `P4·6`, idénticas a `P3·14–19`):**
  - `P4·1`: Portada de solo texto `"PARTE 4 – REALIZAR VALES CORPORATIVOS"`.
  - `P4·2` (`≡ P3·15`): *"Los servicios de vale tienen una característica que nos de empresa y sale ese logo amarillo. Si aprietan en lo de amarrillo se acepta ,si le dan a rechazar. Se anula el vervicio y les manda a NO DISPONIBLE"*. Captura izquierda: mapa con auto y marcador verde del cliente, botón superior rojo `Rechazar` y **panel inferior amarillo** con barra de tiempo verde, origen `Junin Mz.5 - Lt.1 [SEMIRURAL PACHACUTEC]` y destino `[AEROPUERTO]`. Captura derecha: pantalla `"Origen:"` en modo oscuro con `A50 / Chat Base / Información`, cliente `CRHISTIAN`, ícono amarillo `VALE CORPORATIVO` y botón azul `EN SITIO`.
  - `P4·3` (`≡ P3·16`): *"Iniciamos el viaje y lo terminamos. Notando"*. Dos capturas en modo oscuro: a la izquierda `"Origen:"` con botón verde `INICIAR SERVICIO`; a la derecha `"Destino:"` (`Aeropuerto de Arequipa...`) con botón rojo `FINALIZAR`. Ambas muestran el ícono amarillo `VALE CORPORATIVO`.
  - `P4·4` (`≡ P3·17`): *"Completar vale - Editar el vale"*. Captura tras presionar `FINALIZAR`: encabezado `VALE CORPORATIVO` con `"Ver detalles >"`, bloque `"Califica a CRHISTIAN ★ 4.99 - 129 viajes"` con **5 estrellas amarillas** y campo `"Puedes escribir una observación"`, tarjeta `"VISTA PREVIA"` con insignia amarilla `"⚠ Por confirmar"`, `"Datos del viaje"`, `"CP 1 pasajero"`, `"1 destino"`, alerta `"⚠ Falta seleccionar la empresa para completar el vale."`, botón azul **`Completar Vale`** (señalado con flecha y recuadro rojo) y botón rojo inferior `COMPLETAR SERVICIO`.
  - `P4·5` (`≡ P3·18`): *"Llenado de vales corporativo."* Captura central: pantalla `← Vales digitales Taxitel` con selector desplegable `Empresa` (`PEPITO PRUEBA TAXITEL`), sección `Nombres de pasajeros` con botón `+` y lista de pasajeros con botón rojo `✕` (`MIGUEL GRAU`, `ALFONSO UGARTE`), sección `Destinos` con botón `+` y lista con `✕` (`CRUZE CAYMA`, `CABALLERIAS DE UCHUMAYO`, `PLAZA DE UCHUMAYO`, `GARITA CHINA`) y botón rojo `Guardar preliminar`. Captura inferior derecha: campo `Nota adicional` con texto de ejemplo (`- TIEMPO ESPERA 10 MINUTOS / - CARGA: CAJAS PAQUETES DE GASEOSAS / - MENSAJERIA: SOBRES - MESA DE PARTE / - SI HUBO PEAJE-PLAYA-AEROPUERTO`). El texto documenta las reglas de llenado: separar un espacio/renglón por cada pasajero y cada destino; **evitar opiniones personales y sugerencias de precios**; en `Nota adicional` registrar tiempo de espera (**por cada 3 minutos se paga 1 sol**), carga, mensajería (bajar del vehículo a dejar un sobre en mesa de partes) y si pagó peaje, playa o ingreso al aeropuerto.
  - `P4·6` (`≡ P3·19`): *"Revisión que los datos estén correctos y también que hayamos puntuado al pasajero entonces le damos su finalización. Que es con Completar Servicio."* Captura final: las 5 estrellas marcadas, tarjeta `VALE CORPORATIVO` con insignia verde `04`, empresa `PEPITO PRUEBA TAXITEL`, avatares `MG` y `AU` (`2 pasajeros`), `4 destinos`, recuadro verde `NOTA ADICIONAL` con `"Ver más"`, botón azul `Editar Vale` y botón rojo `COMPLETAR SERVICIO`.

### 2.3 Matriz consolidada de las 51 páginas

La matriz de la sección `§2.4` de v2.0 fue verificada línea por línea contra los 4 PDF y se **mantiene vigente en su totalidad**, completándose aquí con la trazabilidad exacta de los objetos de imagen (`idx`, dimensiones y hash SHA-256) en la tabla de inventario de **§7.2** y con las pantallas del catálogo de **§3.1**:

| Rango de páginas | Documento | Cobertura en matriz | Pantallas involucradas (IDs de §3.1) | Imágenes incrustadas |
|---|---|---|---|---|
| `P1·1` – `P1·13` (13 págs.) | `PARTE_1.pdf` | 100 % verificada | `portada`, `escritorio`, `no-disponible`, `dlg-cambiar-estado`, `disponible-lista`, `servicio-calle`, `servicio-calle-en-curso`, `completar-servicio`, `mensajes`, `dlg-alerta`, `dlg-confirmar-finalizar` | 17 objetos (`P1p1#1` a `P1p13#1`) |
| `P2·1` – `P2·12` (12 págs.) | `Parte_2_ok.pdf` | 100 % verificada | `portada`, `dlg-cambiar-estado`, `disponible-lista`, `punto-importante`, `datos-servicio`, `esperando-cliente`, `viaje-origen`, `dlg-alerta`, `mensajes`, `info-viaje`, `viaje-destino` | 18 objetos (`P2p1#1` a `P2p12#3`) |
| `P3·1` – `P3·20` (20 págs.) | `PARTE_3_ok.pdf` | 100 % verificada | `portada`, `disponible-espera`, `menu-lateral`, `perfil`, `historial`, `llegadas`, `informes`, `claves`, `normas-conducta`, `pagos-recargas`, `cobrar-vales`, `dlg-recarga-exitosa` + duplicados de vales (`P3·14–19`) y `punto-importante` (`P3·20`) | 29 objetos (`P3p1#1` a `P3p20#1`; `P3·14` tiene 0) |
| `P4·1` – `P4·6` (6 págs.) | `PARTE_4_ok.pdf` | 100 % verificada | `portada`, `oferta-vale`, `viaje-origen`, `viaje-destino`, `completar-servicio` (vale sin completar y completado), `form-vale` | 8 objetos (`P4p2#1` a `P4p6#1`; `P4·1` tiene 0) |

---

## 3. Inventario Consolidado de Pantallas, Diálogos y Módulos Pedagógicos

### 3.1 Catálogo maestro de pantallas y diálogos (28 vistas de interfaz + 1 ficha didáctica)

Cada vista tiene un `screenId` único e inmutable que se utiliza tanto en los archivos JSON de capacitación como en el `ScreenRendererComponent` del Simulador H-E2 y en la máquina de estados (§13):

| # | `screenId` | Tipo | Nombre funcional | Tema en PDF | Estados asociados (§13) | Evidencia (`Doc·Pág`) |
|---:|---|---|---|---|---|---|
| 1 | `escritorio` | Vista externa | Escritorio Android con ícono `Conductor` | N/A | `S01` | `P1·2` |
| 2 | `no-disponible` | Pantalla base | Estado `NO DISPONIBLE` (fondo rojo, cara dormida, barra `💬 ⇄ ⚠`) | Claro | `S02` | `P1·3`, `P1·4`, `P1·11`, `P1·12` |
| 3 | `disponible-espera` | Pantalla base | Estado `Disponible` sin ofertas ("En espera de solicitudes de taxi") | Oscuro | `S03` | `P3·2` |
| 4 | `disponible-lista` | Pantalla base | Estado `Disponible` con lista de tarjetas de viaje | Claro | `S04` | `P1·6`, `P2·3`, `P2·5` |
| 5 | `servicio-calle` | Pantalla base | Estado `SERVICIO DE CALLE` (fondo azul, botón `Iniciar servicio`) | Claro | `S05` | `P1·8` |
| 6 | `datos-servicio` | Pantalla flujo | `← Datos del servicio` (mapa, cotizador `− S/ +`, botón `ACEPTAR`) | Claro | `S06` | `P2·5` |
| 7 | `esperando-cliente` | Pantalla flujo | Mapa `"Esperando respuesta del cliente..."`, `"Conductores en cotización 1"`, botón `Cancelar` | Claro | `S07` | `P2·6` |
| 8 | `oferta-vale` | Pantalla flujo | Oferta entrante de vale corporativo (mapa + panel amarillo + botón `Rechazar`) | Claro/Oscuro | `S08` | `P3·15`, `P4·2` |
| 9 | `viaje-origen` | Pantalla flujo | Servicio activo rumbo al cliente (`Origen:`, Waze/Maps, `A50/Chat Base/Información`, botón `EN SITIO` o `INICIAR SERVICIO`) | Claro y Oscuro | `S09`, `S10` | `P2·7–11`, `P3·15–16`, `P4·2–3` |
| 10 | `viaje-destino` | Pantalla flujo | Servicio en tránsito hacia el destino (`Destino:`, botón rojo `FINALIZAR`) | Claro y Oscuro | `S11` | `P2·12`, `P3·16`, `P4·3` |
| 11 | `servicio-calle-en-curso` | Pantalla flujo | Servicio de calle activo (`Servicio`, zona, `A50/Chat Base`, `EFECTIVO`, botón `FINALIZAR`) | Claro | `S12` | `P1·9` |
| 12 | `info-viaje` | Subpantalla | `← Información del viaje` (`Ir por`, `Origen` con `Cancelar viaje ✕`, `Destino`, `Tarifa`) | Claro | `S13` | `P2·10` |
| 13 | `completar-servicio` | Pantalla cierre | Cierre de servicio: variante **efectivo/app** (tarjeta verde `S/ 6.50` + `COMPLETAR SERVICIO`) y variante **vale corporativo** (calificación 5★ + vista previa vale + `Completar/Editar Vale` + `COMPLETAR SERVICIO`) | Claro y Oscuro | `S14`, `S15`, `S17` | `P1·10`, `P1·13`, `P3·17`, `P3·19`, `P4·4`, `P4·6` |
| 14 | `form-vale` | Formulario | `← Vales digitales Taxitel` (Empresa, Pasajeros `+/✕`, Destinos `+/✕`, `Nota adicional`, `Guardar preliminar`) | Oscuro | `S16` | `P3·18`, `P4·5` |
| 15 | `mensajes` | Subpantalla | `← Mensajes` (historial de avisos de operadora, campo `"Escribe un mensaje"`, botón enviar) | Claro | `S18` | `P1·11`, `P2·9` |
| 16 | `menu-lateral` | Drawer / Menú | Menú hamburguesa desplegado (datos conductor, estado, `SALDO ACTUAL`, 8 opciones, `CERRAR SESIÓN`, `Versión 5.1.1`) | Oscuro y Claro | `S19` | `P3·2–6`, `P3·9`, `P3·12–13` |
| 17 | `perfil` | Pantalla menú | `← Perfil` (datos unidad, evaluación, calificación 4.97, vencimiento seguro, switch envíos) | Oscuro | `S20` | `P3·3` |
| 18 | `historial` | Pantalla menú | `← Historial` (switch `Sólo Vales`, filtros `Desde`/`Hasta` con calendario, lista de viajes) | Oscuro | `S21` | `P3·4` |
| 19 | `llegadas` | Pantalla menú | `← Llegadas` (panel aeropuerto AQP en vivo, pestañas `Salidas`/`Llegadas`, fecha/hora, vuelos) | Oscuro/Claro | `S22` | `P3·5` |
| 20 | `informes` | Pantalla menú | `← Informes` (lista con `Claves` y `Normas de Conducta`) | Oscuro | `S23` | `P3·6` |
| 21 | `claves` | Pantalla menú | `← Claves` (tabla `CLAVES` 1–11 y tabla `Zonas de Trabajo` 1–11) | Oscuro/Claro | `S24` | `P3·7` |
| 22 | `normas-conducta` | Pantalla menú | `← Normas de Conducta` (Manual 2026–2027, buscador y 5 chips de filtro) | Claro | `S25` | `P3·8` |
| 23 | `pagos-recargas` | Pantalla menú | `✕ Pagos y recargas` (`+ Recargas` y `Mis movimientos`) | Oscuro | `S26` | `P3·9` |
| 24 | `cobrar-vales` | Pantalla menú | `← Cobrar vales` (variante vacía 15 días y variante con lista de vales, checkboxes, comisión 2 % y botón `RECARGAR`) | Oscuro y Claro | `S27` | `P3·10`, `P3·11` |
| 25 | `dlg-cambiar-estado` | Diálogo modal | Modal `Cambiar estado:` (`Disponible` / `Servicio de Calle` [+ opción inferida `No Disponible`]) | Claro | `S28` | `P1·4`, `P1·5`, `P1·7`, `P2·2` |
| 26 | `dlg-alerta` | Diálogo modal | Modal `¿Deseas enviar alerta de emergencia?` (`Cancelar` / `Enviar`) | Claro | `S29` | `P1·12`, `P2·8` |
| 27 | `dlg-confirmar-finalizar` | Diálogo modal | Modal `¿Seguro desea finalizar este servicio?` (`Cancelar` / `Sí, finalizar`) | Claro | `S30` | `P1·13` |
| 28 | `dlg-recarga-exitosa` | Diálogo modal | Modal `RECARGA EXITOSA` con check verde y botón `ACEPTAR` | Claro/Oscuro | `S31` | `P3·12` |
| — | `punto-importante` | Ficha didáctica | Lámina explicativa de las dos distancias de una tarjeta de servicio (no es pantalla de la app) | Claro | — (solo Capacitación) | `P2·4`, `P3·20` |

> **Nota sobre conteo (28 vistas → 31 estados):** existen **24 pantallas/vistas de la aplicación** (`#1` a `#24`: 1 vista externa + 4 pantallas base + 10 pantallas/subpantallas/formularios de flujo + 1 drawer de menú + 8 pantallas del menú) + **4 diálogos modales** (`#25` a `#28`) = **28 vistas de interfaz** (más 1 ficha didáctica `punto-importante` exclusiva del Modo Capacitación). Estas 28 vistas se corresponden exactamente con los **31 estados de la máquina de estados (§13.1)** porque 26 vistas tienen relación 1:1 con su estado, la vista `#9` (`viaje-origen`) abarca **2** estados operativos (`S09` rumbo al recojo con botón `EN SITIO` y `S10` en el punto con botón `INICIAR SERVICIO`, `+1`) y la vista `#13` (`completar-servicio`) abarca **3** estados de cierre (`S14` efectivo/app, `S15` vale pendiente de empresa y `S17` vale completado listo para cerrar, `+2`): `26 + 2 + 3 = 31 estados`. El aviso de transparencia (`UnconfirmedBehaviorBannerComponent`) no es un estado separado: se proyecta desde la propiedad `state.lastNotice` en el shell del simulador.

### 3.2 Estructura definitiva de los 4 módulos de capacitación

Para evitar que el conductor repita las páginas duplicadas (`P3·14–20`), la capacitación se organiza en **4 módulos temáticos cohesivos**, manteniendo trazabilidad completa con las 51 páginas:

| Módulo (`moduleId`) | Título pedagógico | Fuente primaria | Fuentes secundarias (duplicadas) | Procedimientos incluidos (conteo exacto) | Nº de pasos |
|---|---|---|---|---|---:|
| **`parte1`** | **Módulo 1: Uso Básico y Servicio de Calle** | `PARTE_1.pdf` (`P1·1–13`) | — | **6 procedimientos:** 1. Abrir el aplicativo (`P1·2–3`) · 2. Cambiar de estado (`P1·4, 5, 7`) · 3. Ver lista de viajes (`P1·6`) · 4. Realizar y finalizar un servicio de calle (`P1·8, 9, 10, 13`) · 5. Chat con la operadora (`P1·11`) · 6. Alerta de emergencia (`P1·12`) | **12 pasos** |
| **`parte2`** | **Módulo 2: Realizar un Viaje por Aplicativo** | `Parte_2_ok.pdf` (`P2·1–12`) | `P1·6 ≡ P2·3`, `P3·20 ≡ P2·4` | **5 procedimientos:** 1. Ponerse en Disponible y recibir ofertas (`P2·2–3`) · 2. Interpretar distancias al cliente y al destino (`P2·4`) · 3. Cotizar tarifa en Datos del servicio y esperar respuesta (`P2·5–6`) · 4. Llegar al punto (`EN SITIO`) y usar herramientas (`A50`, `Chat Base`, `Información / Cancelar viaje`) (`P2·7–10`) · 5. Iniciar servicio con el diamante y finalizar en destino (`P2·11–12`) | **11 pasos** |
| **`parte3`** | **Módulo 3: Menú Hamburguesa, Consultas y Recargas** | `PARTE_3_ok.pdf` (`P3·1–13`) | Nota de enlace a Módulo 4 por `P3·14–19` y a Módulo 2 por `P3·20` | **5 procedimientos:** 1. Abrir el menú hamburguesa y conocer sus secciones (`P3·2`) · 2. Consultar Perfil, Historial y Llegadas de vuelos (`P3·3–5`) · 3. Consultar Informes: Claves, Zonas y Normas de Conducta (`P3·6–8`) · 4. Pagos y recargas: cobrar vales, regla del 2 % (50 viajes / 7 días) y verificar saldo (`P3·9–12`) · 5. Cambiar entre Modo Nocturno y Modo Claro (`P3·13`) | **12 pasos** |
| **`parte4`** | **Módulo 4: Realizar Vales Corporativos** | `PARTE_4_ok.pdf` (`P4·1–6`) | `PARTE_3_ok.pdf` (`P3·14–19`) | **3 procedimientos:** 1. Identificar, aceptar o rechazar un servicio de vale corporativo (`P4·2 / P3·15`, 2 pasos) · 2. Ejecutar el viaje de vale: En sitio, Iniciar y Finalizar (`P4·2–3 / P3·15–16`, 2 pasos) · 3. Llenar y editar el vale digital, puntuar al pasajero y completar el servicio (`P4·4–6 / P3·17–19`, 2 pasos) | **6 pasos** |

**Total en Modo Capacitación:** **4 módulos, 19 procedimientos (`6 + 5 + 5 + 3 = 19`) y 41 pasos guiados (`12 + 11 + 12 + 6 = 41`)** que cubren el 100 % de las 51 páginas de los 4 PDF sin obligar al usuario a cursar dos veces el contenido duplicado.

---

## 4. Requisitos Funcionales Consolidados

| ID | Requisito funcional | Modo aplicable | Trazabilidad PDF / Origen |
|---|---|---|---|
| **RF-01** | **Catálogo de módulos:** mostrar los 4 módulos de capacitación con su título, resumen, número de procedimientos/pasos, fuente PDF, estado (`no-iniciado`, `en-curso`, `completado`) y porcentaje de avance. | Capacitación / Home | Sección 3 del encargo; `P1`–`P4` |
| **RF-02** | **Reproductor paso a paso sobre capturas originales:** renderizar para cada paso de un módulo una o hasta tres capturas originales asociadas (`P1·4`, `P3·4`, `P3·18`), su título, explicación sencilla, consejos operativos y la cita exacta de origen (`Documento, página N`). | Capacitación | `P1`–`P4` |
| **RF-03** | **Resaltado visual inteligente sobre capturas:** dibujar superposiciones (`box`, `pulse`, `arrow`, `label`) en coordenadas porcentuales (`0–100`) sobre la captura, adaptando el estilo cuando la captura ya trae marcas rojas incrustadas (`annotationsBaked: true`) para no duplicar bordes. | Capacitación | Hallazgo `H2`, §7.4 |
| **RF-04** | **Práctica guiada mediante hotspots en capturas:** en los pasos marcados como prácticos, exigir que el conductor toque o active por teclado la zona interactiva correcta sobre la captura para avanzar; si toca fuera o en un hotspot incorrecto, mostrar pista contextual y resaltar la zona objetivo. | Capacitación | Sección 3 y 6 del encargo |
| **RF-05** | **Controles completos del recorrido (`Anterior`, `Siguiente`, `Omitir`, `Finalizar`, `Reiniciar`):** permitir avanzar, retroceder, omitir la práctica guiada (quedando registrado si se completó u omitió), finalizar el módulo y repetirlo cuantas veces desee. | Capacitación y Tour en Exploración | Sección 6 del encargo |
| **RF-06** | **Índice lateral de procedimientos y revisión libre:** mostrar los pasos agrupados por procedimiento; permitir saltar a cualquier paso ya visitado durante el curso y habilitar el salto libre a todos los pasos una vez completado el módulo (`DA-09`). | Capacitación | Sección 3 del encargo |
| **RF-07** | **Motor reutilizable *Interactive Product Tour*:** proveer un motor desacoplado capaz de ejecutar recorridos con pasos `EXPLICATIVO`, `PRACTICO` y `CONDICIONAL`, oscureciendo el fondo (*spotlight*), posicionando un *tooltip* emergente junto al elemento objetivo y haciendo *auto-scroll* cuando sea necesario. | Capacitación y Exploración | Sección 6 y 7.4 del encargo |
| **RF-08** | **Simulador funcional de estados operativos y servicio de calle (H-E2):** simular la apertura desde el escritorio Android (`Conductor`), el estado `NO DISPONIBLE`, el diálogo `Cambiar estado` y el flujo completo de `SERVICIO DE CALLE` hasta la confirmación `¿Seguro desea finalizar este servicio?`. | Exploración | `PARTE 1` (`P1·2–10, 13`) |
| **RF-09** | **Simulador de viaje por aplicativo y cotización:** simular la lista de ofertas en `Disponible`, la selección de un viaje, la negociación del precio con los botones `−` y `+` en `Datos del servicio`, la pantalla `Esperando respuesta del cliente...`, las etapas `EN SITIO`, `INICIAR SERVICIO` y `FINALIZAR`, y la subpantalla `Información del viaje` con `Cancelar viaje`. | Exploración | `PARTE 2` (`P2·2–12`) |
| **RF-10** | **Simulador de chat con operadora y alerta de emergencia local:** simular la pantalla `Mensajes` (lectura de avisos de despacho y envío local de mensajes de práctica) y el modal `¿Deseas enviar alerta de emergencia?` tanto desde la barra inferior (`💬`, `⚠`) como desde la barra de servicio (`Chat Base`, `A50`), garantizando que **jamás se ejecute una alerta o comunicación externa real**. | Exploración | `P1·11–12`, `P2·8–9` |
| **RF-11** | **Simulador del menú hamburguesa y pantallas informativas:** simular la apertura del drawer lateral (`☰`) y la navegación funcional a `Perfil` (con interruptor de envíos), `Historial` (con interruptor `Sólo Vales` y filtro de fechas), `Llegadas` (panel de vuelos AQP), `Informes` (`Claves` con tablas de claves y zonas; `Normas de Conducta` con buscador y filtros por gravedad) y el cambio instantáneo entre **Modo Nocturno y Modo Claro**. | Exploración | `PARTE 3` (`P3·2–8, 13`) |
| **RF-12** | **Simulador de Pagos, Recargas y Cobro de Vales:** simular `Pagos y recargas` → `Cobrar vales` (alternando entre vista vacía y vista con vales confirmados), la selección múltiple de vales con casillas de verificación, el cálculo en vivo de `Total seleccionado`, la visualización de la regla de comisión del 2 % (`50` servicios en ventana móvil de 7 días), el modal `RECARGA EXITOSA` y la actualización simulada del `SALDO ACTUAL`. | Exploración | `PARTE 3` (`P3·9–12`) |
| **RF-13** | **Simulador de Vales Corporativos y formulario de Vales Digitales:** simular la oferta amarilla de vale corporativo (`Aceptar` tocando el panel amarillo / `Rechazar` volviendo a `NO DISPONIBLE`), el viaje con etiqueta `VALE CORPORATIVO`, la pantalla `Completar vale` con validación de empresa faltante, el formulario `Vales digitales Taxitel` (selección de empresa, adición/eliminación dinámica de pasajeros y destinos con `+/✕`, campo `Nota adicional` con validador didáctico de buenas prácticas), la calificación de 1 a 5 estrellas y el cierre con `COMPLETAR SERVICIO`. | Exploración | `PARTE 4` (`P4·2–6` ≡ `P3·15–19`) |
| **RF-14** | **Transparencia de comportamientos inferidos o pendientes en el simulador:** cuando el conductor ejecute en el simulador una transición clasificada como `INF` o `PEN` (p. ej., qué pantalla aparece tras `Sí, finalizar` o al pulsar `Comentarios`), mostrar una banda informativa no intrusiva indicando que ese paso es un comportamiento simulado pendiente de confirmación oficial por Taxitel, y ofrecer controles de escenario (p. ej. "Simular que el cliente acepta / rechaza la cotización"). | Exploración | Sección 4.3 y 8 del encargo |
| **RF-15** | **Recorridos guiados sobre el simulador:** ofrecer en el Modo Exploración al menos 4 recorridos interactivos guiados (*tours* prácticos con pasos `PRACTICO` y `CONDICIONAL`) donde el `TourEngine` pide al conductor completar misiones reales sobre el simulador (p. ej., "Misión 1: Completa un servicio de calle", "Misión 2: Cotiza y realiza un viaje de app", "Misión 3: Cobra tus vales y activa el modo claro", "Misión 4: Realiza y llena un vale corporativo"). | Exploración + Tour | Sección 6 y 7.4 del encargo |
| **RF-16** | **Persistencia local y reinicio de progreso:** guardar automáticamente en `localStorage` el avance de módulos, pasos, tours completados y preferencias (como el tema claro/oscuro), con opción explícita para reiniciar el progreso o restaurar el estado inicial del simulador. | Global | Sección 6 y 11 del encargo |

---

## 5. Requisitos No Funcionales Consolidados

| ID | Categoría | Especificación verificable |
|---|---|---|
| **RNF-01** | **Rendimiento de carga** | *First Contentful Paint* < 1.5 s y carga interactiva inicial < 3.0 s en conexión 4G móvil; bundle JS inicial < 350 KB (comprimido) mediante *lazy loading* por ruta (`/capacitacion`, `/exploracion`). |
| **RNF-02** | **Rendimiento de imágenes** | Imágenes de producción en formato **WebP** (< 200 KB por captura; < 300 KB en páginas compuestas), con atributos `width` y `height` explícitos para evitar *Cumulative Layout Shift* (`CLS = 0`) y `loading="lazy"` en imágenes fuera de la vista activa. |
| **RNF-03** | **Fidelidad y límite de escala** | Las capturas originales (ancho nativo 253–470 px) nunca deben escalarse por encima de `1.3×` de su resolución nativa en pantallas grandes (`max-width: min(100%, calc(var(--native-w) * 1.3))`), enmarcándose en un contenedor de dispositivo móvil. |
| **RNF-04** | **Trazabilidad documental** | El 100 % de las capturas publicadas en `public/content/` debe tener su entrada correspondiente en `content-source/manifest.json` con SHA-256 del PDF de origen, página, método (`embedded` o `crop`), hash de la maestra y estado de revisión. |
| **RNF-05** | **Accesibilidad (WCAG 2.1 AA)** | Navegación completa por teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, flechas `←`/`→` en pasos explicativos); contraste mínimo `4.5:1` en textos del shell y *tooltips*; `aria-label` descriptivo en cada hotspot y botón del simulador; `aria-live="polite"` al cambiar de paso en el tour; respeto a `prefers-reduced-motion: reduce`. |
| **RNF-06** | **Diseño Responsive (Mobile First)** | Prioridad Mobile First (`320px–430px` vertical como flujo primario para el 90 % de conductores), escalando a tablet (`768px–1023px`) y escritorio (`≥1024px`): áreas táctiles ≥ `44–48 px`, cero overflow horizontal desde `320px`, sin dependencia de hover, bisel telefónico suprimido en `<768px` y *tooltip* tipo *bottom/top sheet* dentro del área visible (`visualViewport`). |
| **RNF-07** | **Seguridad y aislamiento** | Cero llamadas de red a servicios externos en tiempo de ejecución (solo carga de JSON e imágenes locales del mismo origen); prohibición absoluta de `tel:`, `https://waze.com`, envíos de formularios externos o geolocalización real. |
| **RNF-08** | **Privacidad y control de acceso real** | Las capturas originales del Modo Capacitación contienen datos personales reales sin anonimizar (`§7.4`). Dado que `robots.txt` y `<meta name="robots" content="noindex, nofollow">` son únicamente directivas anti-indexación para buscadores y **no constituyen control de acceso ni convierten una URL pública en privada**, todo despliegue externo que sirva las capturas originales debe protegerse obligatoriamente detrás de **Cloudflare Access (Zero Trust)** o un mecanismo de autenticación equivalente antes de compartir la URL (`DA-03`, `DA-26`, §14.1). |
| **RNF-09** | **Mantenibilidad y separación** | Cero textos pedagógicos, coordenadas de hotspots o reglas de transición codificados (*hardcoded*) dentro de componentes `.ts` o plantillas `.html`; todo el contenido de capacitación vive en `public/content/**/*.json` y la definición de estados/transiciones en catálogos tipados puros. |
| **RNF-10** | **Arquitectura Angular moderna** | 100 % componentes `standalone`, `ChangeDetectionStrategy.OnPush`, reactividad basada en **Angular Signals** (`signal`, `computed`, `input`, `output`), control de flujo nativo (`@if`, `@for`, `@switch`) y ejecución **Zoneless** (`provideZonelessChangeDetection()`). |
| **RNF-11** | **Compatibilidad de navegadores** | Últimas 2 versiones estables de Chrome (Android y Desktop, prioritario), Edge, Firefox y Safari (iOS/macOS). |
| **RNF-12** | **Portabilidad de despliegue** | Salida de compilación 100 % estática (`dist/taxitel-capacitacion/browser/`), desplegable sin cambios de código en Cloudflare (Workers Static Assets o Pages) o Vercel Pro. |

---

## 6. Decisiones Tecnológicas Auditadas

### 6.1 Matriz de versiones verificadas en fuentes oficiales (consulta: 2026-11-23 / 2026-11-24)

Se verificaron las versiones directamente contra el registro oficial de `npm` (`npm view`) y la documentación oficial de Angular (`https://angular.dev/reference/versions` y `https://angular.dev/reference/releases`):

| Tecnología / Paquete | Versión en entorno / Objetivo | Requisito oficial verificado (`engines` / `peerDependencies`) | Estado en el entorno (`APLICATIVO`) | Decisión |
|---|---|---|---|---|
| **Node.js** | **v24.17.0** (instalado) | Angular 22.3.0 exige `^22.22.3 \|\| ^24.15.0 \|\| >=26.0.0` | ✅ Instalado y compatible | Mantener Node.js 24.17.0 |
| **npm** | **v11.13.0** (instalado) | Angular 22.3.0 exige `^6.11.0 \|\| ^7.5.6 \|\| >=8.0.0` | ✅ Instalado y compatible | Mantener npm 11.13.0 |
| **Git** | **v2.55.0.windows.3** | Control de versiones local y remoto | ✅ Instalado (`C:\Program Files\Git\cmd\git.exe`) | Usar en Tarea `T0.4` |
| **Angular Framework y CLI** (`@angular/core`, `@angular/cli`, `@angular/build`) | **`22.3.0`** (`~22.3.0`) | Versión estable con **Soporte Activo** (lanzada `2026-06-03`, soporte activo hasta `2027-06`, LTS hasta `2028-06`). Angular v2–v19 están fuera de soporte; v20 y v21 están solo en LTS. | ⏳ Pendiente de instalar (bloqueado hasta Fase 0) | **Seleccionado: Angular `~22.3.0`** (`DA-01`) |
| **TypeScript** | **`~6.0.x`** (`>=6.0.0 <6.1.0`) | `@angular/compiler-cli@22.3.0` y `@angular/build@22.3.0` exigen estrictamente `typescript: >=6.0 <6.1` (nota: `typescript@latest` en npm es `7.0.2`, por lo que debe fijarse en `~6.0.0`). | ⏳ Se instalará con `ng new` | **Fijar `typescript: ~6.0.0`** |
| **RxJS** | **`~7.8.2`** (`^7.4.0`) | `@angular/core@22.3.0` exige `^6.5.3 \|\| ^7.4.0` | ⏳ Se instalará con `ng new` | Usar **Signals** para estado; RxJS solo para `HttpClient` y eventos de router |
| **Detección de cambios** | **Zoneless** (`provideZonelessChangeDetection()`) | `zone.js` es opcional en `@angular/core@22.3.0` | ⏳ Configuración de `app.config.ts` | **Sin `zone.js`** (`DA-01`, `DA-20`) |
| **Ejecutor de pruebas unitarias** | **Vitest** (`^5.0.0`) con `@angular/build:unit-test` | `@angular/build@22.3.0` soporta nativamente `vitest: ^4.0.8 \|\| ^5.0.0` (`latest`: `5.1.1`) sin necesidad de Karma | ⏳ Se configurará en `T0.3` | **Seleccionado: Vitest** (`DA-21`) |
| **Estilos** | **SCSS** nativo con CSS Custom Properties | Soportado nativamente por `@angular/build` | ⏳ Se configurará en `T0.3` | **SCSS propio sin librerías UI externas** (`DA-10`) |

### 6.2 Ratificación de la arquitectura sin backend (Opción A)

Tras analizar las 51 páginas de los 4 PDF, se confirma que **todas las funcionalidades de la capacitación y del simulador son deterministas y autocontenidas**:
- Las ofertas de viaje, los mensajes de la operadora, los vuelos del aeropuerto AQP, las tablas de claves/zonas, las normas de conducta y los vales por cobrar son **conjuntos de datos de entrenamiento predefinidos (semilla)** que sirven para que el conductor practique.
- Incorporar hoy **Java Spring Boot + PostgreSQL** (Opción B) o un BaaS (Opción C) introduciría costos mensuales de servidor, latencia de red, mantenimiento de base de datos y configuración CORS sin aportar ningún valor pedagógico adicional.
- Por tanto, se **ratifica definitivamente la Opción A (SPA estática en Angular 22.3)** para la versión 1.0 (`DA-05`).

### 6.3 Herramientas de extracción de imágenes y cumplimiento de licencias

| Paquete | Versión verificada | Licencia | Dónde se instala | Uso permitido y restricción de arquitectura |
|---|---|---|---|---|
| **`mupdf`** | `^1.28.6` | **`AGPL-3.0-or-later`** | **Exclusivamente** en `tools/pdf-extract/package.json` | Se ejecuta solo en la máquina del desarrollador mediante scripts Node.js para leer los PDF y extraer/renderizar PNG maestros. **Prohibido** incluirlo en el `package.json` de la aplicación Angular o importarlo desde `src/`. |
| **`sharp`** | `^0.35.5` | **`Apache-2.0`** | En `tools/pdf-extract/package.json` | Recorte determinista (`extract`) de las 5 páginas aplanadas y conversión/compresión a **WebP** de producción. Licencia permisiva compatible con cualquier distribución. |
| **`pdf-parse`** | `^2.4.5` (en raíz temporal) | MIT | **Se elimina** en `T0.2` | Obsoleto e innecesario; fue instalado en la ejecución 1 y se limpia al preparar el entorno (`DA-12`). |

### 6.4 Limitaciones de `localStorage` y condición de disparo para un futuro Backend (v2)

El almacenamiento local (`localStorage`, clave `taxitel.progress.v1`) presenta seis limitaciones inherentes que están documentadas y aceptadas para el MVP de autoaprendizaje:
1. El progreso está atado al navegador y dispositivo físico del conductor.
2. Si el conductor borra los datos del navegador o usa modo incógnito, el progreso se reinicia.
3. No existe sincronización entre dispositivos (celular ↔ PC).
4. No existe identidad autenticada del conductor.
5. La administración de Taxitel no dispone de un panel centralizado para auditar quién completó la capacitación.
6. Los datos en `localStorage` pueden ser editados desde las herramientas del navegador, por lo que no constituyen certificación auditable.

**Condición arquitectónica de disparo para Backend (Spring Boot + PostgreSQL):**
Solo se incorporará un backend en una futura **versión 2.0** si Taxitel solicita formalmente al menos uno de estos tres requisitos: *(a)* autenticación nominal de conductores contra su padrón de unidades, *(b)* reporte centralizado de cumplimiento/aprobación para habilitar al conductor a recibir servicios, o *(c)* administración dinámica de módulos y exámenes desde un backoffice.
**Preparación actual:** toda lectura y escritura de progreso pasa por el token de inyección `PROGRESS_STORE` (interfaz `ProgressStore` en §10.2, contrato #16). Para migrar a Spring Boot en v2 bastará con proveer `HttpProgressStoreService` en `app.config.ts` sin modificar un solo componente visual.

---

## 7. Gestión de Capturas, Trazabilidad y Pipeline de Recursos

### 7.1 Estado real de las actividades de imágenes (auditoría de honestidad documental)

Es obligatorio distinguir entre el trabajo de **investigación experimental** ya ejecutado en la carpeta temporal de la conversación (`C:\Users\JORGE\.gemini\antigravity\brain\0a83ba60-4879-4cd9-82ec-c3f6758eeb74\scratch\`) y los **recursos de producción del proyecto** en `d:\Usuarios\JORGE\Desktop\APLICATIVO\`:

| # | Categoría / Etapa del recurso | Estado actual real (2026-11-24) | Ubicación actual | Qué falta para producción (Responsable: Sonnet) |
|---:|---|---|---|---|
| **1** | **Imágenes inspeccionadas visualmente** | ✅ **100 % completado** (51 páginas y 72 objetos analizados) | Renders en `brain/.../scratch/renders/parte1..4/` y `docs/scratch/parte1_pages/` | Nada; el análisis visual y de objetos está cerrado. |
| **2** | **Imágenes extraídas experimentalmente** | ✅ **100 % completado en espacio temporal** (72 PNG extraídos con `dupes.mjs` y hasheados) | `brain/.../scratch/extract_test/` y `embedded_images_index.json` | Esta extracción fue una prueba de viabilidad fuera del repositorio del proyecto. |
| **3** | **Capturas maestras en el proyecto (`content-source/`)** | ❌ **0 % en el workspace del proyecto** (la carpeta `content-source/` aún no existe) | Destino: `APLICATIVO/content-source/parte1..4/masters/` | Ejecutar Tarea `T2.2` (`extract.mjs`) para generar las maestras PNG y los recortes de las 5 páginas aplanadas dentro del proyecto. |
| **4** | **Imágenes optimizadas WebP (`public/content/`)** | ❌ **0 % en el workspace del proyecto** | Destino: `APLICATIVO/public/content/parte1..4/img/*.webp` | Ejecutar Tarea `T2.3` (`optimize.mjs`) desde las maestras. |
| **5** | **Manifiestos y verificación SHA-256 en el proyecto** | ❌ **0 % en el workspace del proyecto** | Destino: `APLICATIVO/content-source/manifest.json` | Ejecutar Tarea `T2.2` y `T2.3` (`verify.mjs`). |
| **6** | **Asociación de imágenes y coordenadas en JSON** | ⚠️ **Diseñada en arquitectura (§3.2, §7.2, §10)**; archivos `.json` aún no creados | Destino: `APLICATIVO/public/content/parte1..4/module.json` | Ejecutar Tareas `T4.2`, `T4.3`, `T5.1`, `T5.2` y validar con `validate-content.mjs`. |

### 7.2 Inventario técnico completo de los 72 objetos de imagen incrustados en los 4 PDF

La siguiente tabla registra los **72 objetos de imagen** extraídos y verificados con `mupdf`, su resolución nativa exacta, los primeros 12 caracteres del hash SHA-256 de su bitmap PNG sin pérdida, si son duplicados exactos de otra imagen, si pertenecen a una diapositiva aplanada que requiere recorte (`crop`) y si tienen marcas rojas incrustadas en sus píxeles (`baked`):

#### PARTE 1 (`PARTE_1.pdf` — 17 objetos incrustados)

| Objeto (`Doc·Pág#Idx`) | ID canónico de captura | Dimensión nativa (px) | Hash SHA-256 (12 hex) | Método de extracción | Marcas rojas en píxeles | Pantalla / Contenido |
|---|---|---|---|---|---|---|
| `P1p1#1` | `p1-pg01-logo` | `878 × 591` | `737711778b1d` | `embedded` | No | Logo Taxitel de portada |
| `P1p2#1` | `p1-pg02-bg` *(capa base)* | `466 × 896` | `acc132a788be` | `skip` (oculta tras `#2`) | No | Fondo de captura en `P1·2` |
| `P1p2#2` | `p1-pg02-escritorio` | `458 × 894` | `543f453d7409` | `embedded` | **Sí** (recuadro + `1` en `Conductor`) | `escritorio` Android con ícono `Conductor` |
| `P1p3#1` | `p1-pg03-no-disponible` | `464 × 895` | `f56c19377daf` | `embedded` | **No** (captura limpia) | `no-disponible` limpia (reutilizable como base) |
| `P1p4#1` | `p1-pg04-no-disp-btn` | `468 × 896` | `81d523b0a174` | `embedded` | **Sí** (flecha + recuadro en `⇄`) | `no-disponible` señalando botón `⇄` |
| `P1p4#2` | `p1-pg04-dlg-estado` | `466 × 896` | `139f6ea52b2a` | `embedded` | **No** (captura limpia) | `dlg-cambiar-estado` limpio |
| `P1p5#1` | `p1-pg05-dlg-disponible` | `323 × 627` | `378179f8633e` | `embedded` | **Sí** (recuadro en `Disponible`) | `dlg-cambiar-estado` resaltando `Disponible` |
| `P1p6#1` | `p1-pg06-lista-viajes` | `447 × 855` | `187bb7b92b14` | `embedded` | **Sí** (2 recuadros en tarjetas) | `disponible-lista` (`SEMIRURAL PACHACUTEC`) |
| `P1p7#1` | `p1-pg07-dlg-calle` | `444 × 855` | `0fc88040d96f` | `embedded` | **Sí** (flecha + recuadro en `Servicio de Calle`) | `dlg-cambiar-estado` resaltando `Servicio de Calle` |
| `P1p8#1` | `p1-pg08-servicio-calle` | `445 × 856` | `11cffc8f48fb` | `embedded` | **Sí** (flecha + recuadro en `Iniciar servicio`) | `servicio-calle` (pantalla azul) |
| `P1p9#1` | `p1-pg09-calle-en-curso` | `447 × 854` | `7797dafce261` | `embedded` | **Sí** (flecha + recuadro en `FINALIZAR`) | `servicio-calle-en-curso` |
| `P1p10#1` | `p1-pg10-precio-sugerido` | `444 × 858` | `56ac6eef6874` | `embedded` | **Sí** (recuadros, flechas y números `1`, `2`) | `completar-servicio` (`EFECTIVO S/ 6.50`) |
| `P1p11#1` | `p1-pg11-no-disp-chat` | `420 × 819` | `1a470727b53f` | `embedded` | **Sí** (recuadro en `💬`) | `no-disponible` señalando botón `💬` |
| `P1p11#2` | `p1-pg11-mensajes` | `466 × 908` | `57c2a096512f` | `embedded` | **No** (captura limpia) | `mensajes` (chat con operadora) |
| `P1p12#1` | `p1-pg12-no-disp-alerta` | `428 × 822` | `131c86a86c37` | `embedded` | **Sí** (recuadro en `⚠` + tiradores de edición) | `no-disponible` señalando botón `⚠` |
| `P1p12#2` | `p1-pg12-dlg-alerta` | `330 × 270` | `162e1f5294c6` | `embedded` | **No** (recorte del modal) | `dlg-alerta` (`¿Deseas enviar alerta...?`) |
| `P1p13#1` | `p1-pg13-confirmar-fin` | `444 × 866` | `578c5e35cdd9` | `embedded` | **Sí** (flecha + recuadro en `Sí, finalizar`) | `dlg-confirmar-finalizar` sobre `S/ 6.50` |

#### PARTE 2 (`Parte_2_ok.pdf` — 18 objetos incrustados)

| Objeto (`Doc·Pág#Idx`) | ID canónico de captura | Dimensión nativa (px) | Hash SHA-256 (12 hex) | Método de extracción | Marcas rojas en píxeles | Pantalla / Contenido y duplicados |
|---|---|---|---|---|---|---|
| `P2p1#1` | `p2-pg01-logo` | `422 × 284` | `b9ae82aa1318` | `embedded` | No | Logo Taxitel de portada (menor resolución que `P1p1#1`) |
| `P2p2#1` | `p2-pg02-dlg-disponible` | `434 × 878` | `3b003f208600` | `embedded` | **Sí** (flecha + recuadro en `Disponible`) | `dlg-cambiar-estado` con barra de estado Android |
| `P2p3#1` | `p2-pg03-lista-viajes` | `447 × 855` | `187bb7b92b14` | `duplicateOf: p1-pg06-lista-viajes` | **Sí** | **Duplicado exacto de `P1p6#1`** |
| `P2p4#1` | `p2-pg04-distancias` | `1451 × 746` | `cef0370f10f4` | `embedded` (lámina didáctica compuesta) | **Sí** (recuadro rojo + flechas fucsia y azul + texto) | `punto-importante` (explicación de las 2 distancias) |
| `P2p5#1` | `p2-pg05-oferta-card` | `281 × 540` | `24518e27d6c1` | `embedded` | **No** (captura limpia) | `disponible-lista` con 1 oferta (`JUNIN 405`, `S/ 20.00`) |
| `P2p5#2` | `p2-pg05-datos-servicio` | `277 × 536` | `cd4e5a64d67a` | `embedded` | **No** (captura limpia) | `datos-servicio` (mapa + `− S/ 21.50 +` + `ACEPTAR`) |
| `P2p6#1` | `p2-pg06-esperando-cliente` | `438 × 834` | `b62093208830` | `embedded` | **No** (captura limpia) | `esperando-cliente` (`Conductores en cotización 1`) |
| `P2p7#1` | `p2-pg07-en-sitio` | `281 × 539` | `1e04c0a972a0` | `embedded` | **No** (captura limpia) | `viaje-origen` limpio con botón azul `EN SITIO` |
| `P2p8#1` | `p2-pg08-origen-a50` | `253 × 488` | `7d25d551e1ec` | `embedded` | **Sí** (recuadro fino en `A50`) | `viaje-origen` señalando `A50` |
| `P2p8#2` | `p2-pg08-origen-dlg-alerta` | `255 × 488` | `d0420aacab0a` | `embedded` | **No** (captura limpia) | `dlg-alerta` superpuesto a `viaje-origen` |
| `P2p9#1` | `p2-pg09-origen-chat` | `254 × 486` | `b4fa53f75b6f` | `embedded` | **Sí** (recuadro en `Chat Base`) | `viaje-origen` señalando `Chat Base` |
| `P2p9#2` | `p2-pg09-mensajes` | `198 × 386` | `f6fd51e861b8` | `embedded` | **No** | `mensajes` (misma vista que `P1p11#2`, menor resolución) |
| `P2p10#1` | `p2-pg10-origen-info` | `253 × 488` | `290bcaa99254` | `embedded` | **Sí** (recuadro en `Información`) | `viaje-origen` señalando `Información` |
| `P2p10#2` | `p2-pg10-info-viaje` | `253 × 486` | `791499b9184c` | `embedded` | **No** (captura limpia) | `info-viaje` con botón `Cancelar viaje ✕` |
| `P2p11#1` | `p2-pg11-iniciar-servicio` | `284 × 540` | `294e829a56e1` | `embedded` | **No** (captura limpia) | `viaje-origen` con botón verde `INICIAR SERVICIO` |
| `P2p12#1` | `p2-pg12-bg1` *(capa oculta)* | `256 × 491` | `3c38b9c09149` | `skip` (cubierta por `#3`) | No | Capa intermedia en el PDF |
| `P2p12#2` | `p2-pg12-bg2` *(capa oculta)* | `256 × 487` | `ccdbc6c877fe` | `skip` (cubierta por `#3`) | No | Capa intermedia en el PDF |
| `P2p12#3` | `p2-pg12-finalizar` | `280 × 540` | `ce8714d90961` | `embedded` | **No** (captura limpia) | `viaje-destino` con botón rojo `FINALIZAR` |

#### PARTE 3 (`PARTE_3_ok.pdf` — 29 objetos incrustados; `P3·14` tiene 0)

| Objeto (`Doc·Pág#Idx`) | ID canónico de captura | Dimensión nativa (px) | Hash SHA-256 (12 hex) | Método de extracción | Marcas rojas en píxeles | Pantalla / Contenido y recortes de páginas aplanadas |
|---|---|---|---|---|---|---|
| `P3p1#1` | `p3-pg01-logo` | `379 × 238` | `4626d155c480` | `embedded` | No | Logo Taxitel de portada |
| `P3p2#1` | `p3-pg02-espera` y `p3-pg02-menu` | `1440 × 807` | `018616615bb0` | **`crop`** (2 recortes de imagen aplanada) | **Sí** (recuadro + flecha en `☰` en recorte 1; recorte 2 limpio) | Recorte A (`x:525..950, y:0..807`): `disponible-espera` · Recorte B (`x:963..1330, y:0..807`): `menu-lateral` |
| `P3p3#1` | `p3-pg03-menu-perfil` y `p3-pg03-perfil` | `1198 × 673` | `0b538ff8baeb` | **`crop`** (2 recortes de imagen aplanada) | **Sí** (recuadro en `Perfil` en recorte 1; recorte 2 limpio) | Recorte A (`x:452..789, y:0..673`): menú · Recorte B (`x:819..1174, y:0..673`): `perfil` |
| `P3p4#1` | `p3-pg04-menu-hist`, `p3-pg04-hist-todos`, `p3-pg04-hist-vales` | `1200 × 672` | `ec184b3104b9` | **`crop`** (3 recortes de imagen aplanada) | **Sí** (recuadro en `Historial` en recorte 1; recortes 2 y 3 limpios) | Recorte A (`x:329..595`): menú · Recorte B (`x:618..896`): `historial` (todos) · Recorte C (`x:905..1185`): `historial` (sólo vales) |
| `P3p5#1` | `p3-pg05-menu-llegadas` y `p3-pg05-llegadas` | `1198 × 676` | `f16d4961756a` | **`crop`** (2 recortes de imagen aplanada) | **Sí** (recuadro en `Llegadas` en recorte 1; recorte 2 limpio) | Recorte A (`x:465..810`): menú · Recorte B (`x:831..1182`): `llegadas` (vuelos AQP) |
| `P3p6#1` | `p3-pg06-informes` | `574 × 538` | `5c909b48d42b` | **`crop`** o `embedded` (contiene menú + `← Informes`) | **Sí** (recuadro en `Informes` y números `1`, `2`) | `menu-lateral` + `informes` (`Claves 1`, `Normas de Conducta 2`) |
| `P3p7#1` | `p3-pg07-claves-tabla` | `469 × 899` | `ea08c84826a6` | `embedded` | **No** (captura limpia) | `claves` (tabla `CLAVES` 1–11) |
| `P3p7#2` | `p3-pg07-claves-zonas` | `471 × 896` | `5b2d5d00731d` | `embedded` | **No** (captura limpia) | `claves` (tabla `Zonas de Trabajo` 1–11) |
| `P3p8#1` | `p3-pg08-normas` | `459 × 901` | `f208d64f7f67` | `embedded` | **No** (captura limpia) | `normas-conducta` (Manual 2026–2027) |
| `P3p9#1` | `p3-pg09-menu-recargas` | `469 × 897` | `4c56d91fa43e` | `embedded` | **Sí** (recuadro en `Recargas`) | `menu-lateral` señalando `Recargas` |
| `P3p9#2` | `p3-pg09-pagos-recargas` | `465 × 896` | `419007022eac` | `embedded` | **Sí** (números `1` y `2` dibujados en rojo) | `pagos-recargas` (`Recargas 1`, `Mis movimientos 2`) |
| `P3p10#1` | `p3-pg10-cobrar-vacio` | `470 × 905` | `fd47dcac0d59` | `embedded` | **No** (captura limpia) | `cobrar-vales` vacío (`S/ 0.00`, `9` servicios en 7 días) |
| `P3p10#2` | `p3-pg10-cobrar-lista-base` | `335 × 652` | `4e736572771f` | **`composite`** (unir con `#3`) | **Sí** (recuadro rojo en primer vale `S/ 54.00`) | `cobrar-vales` con lista de vales (`S/ 270`, `50`, `Comision 2%`) |
| `P3p10#3` | `p3-pg10-cobrar-header-patch` | `414 × 184` | `90acd41106ca` | **`composite`** (parche superior de `#2`) | No | Tarjetas superiores `"Total vales S/ 270 / 50 Comision 2%"` |
| `P3p11#1` | *(repetida de `P3p10#2`)* | `335 × 652` | `4e736572771f` | `duplicateOf: p3-pg10-cobrar-lista` | **Sí** | **Duplicado exacto de `P3p10#2`** |
| `P3p11#2` | *(repetida de `P3p10#3`)* | `414 × 184` | `90acd41106ca` | `duplicateOf: p3-pg10-cobrar-header-patch` | No | **Duplicado exacto de `P3p10#3`** |
| `P3p12#1` | `p3-pg12-recarga-exitosa` | `307 × 591` | `ce911df6ca7d` | `embedded` | **No** (captura limpia) | `dlg-recarga-exitosa` (`RECARGA EXITOSA / ACEPTAR`) |
| `P3p12#2` | `p3-pg12-menu-saldo` | `468 × 896` | `3bf71efeeb61` | `embedded` | **Sí** (recuadro en `SALDO ACTUAL: S/ 480.75`) | `menu-lateral` resaltando el saldo |
| `P3p13#1` | `p3-pg13-menu-oscuro` | `467 × 899` | `6a0e1636cb7f` | `embedded` | **Sí** (recuadro en `Desactivar Modo Nocturno`) | `menu-lateral` en modo nocturno |
| `P3p13#2` | `p3-pg13-menu-claro` | `466 × 897` | `e22e43462de1` | `embedded` | **No** (captura limpia) | `menu-lateral` en modo claro (`Activar Modo Nocturno`) |
| `P3p15#1`..`P3p19#1` | *(8 objetos de vales)* | varias | `36d552c671c1`..`ecccf08d8ce8` | `duplicateOf: p4-pg02..06` | Véase PARTE 4 | **8 duplicados exactos de `PARTE 4` (`P4·2–6`)** |
| `P3p20#1` | *(repetida de `P2p4#1`)* | `1451 × 746` | `cef0370f10f4` | `duplicateOf: p2-pg04-distancias` | **Sí** | **Duplicado exacto de `P2p4#1`** |

#### PARTE 4 (`PARTE_4_ok.pdf` — 8 objetos incrustados; `P4·1` tiene 0)

| Objeto (`Doc·Pág#Idx`) | ID canónico de captura | Dimensión nativa (px) | Hash SHA-256 (12 hex) | Método de extracción | Marcas rojas en píxeles | Pantalla / Contenido (Fuente primaria del Módulo 4) |
|---|---|---|---|---|---|---|
| `P4p2#1` (`≡ P3p15#1`) | `p4-pg02-oferta-vale` | `281 × 540` | `36d552c671c1` | `embedded` | **No** (captura limpia) | `oferta-vale` (mapa con panel amarillo y botón `Rechazar`) |
| `P4p2#2` (`≡ P3p15#2`) | `p4-pg02-vale-en-sitio` | `281 × 538` | `092b69a31aab` | `embedded` | **No** (captura limpia) | `viaje-origen` en modo oscuro con `VALE CORPORATIVO` y `EN SITIO` |
| `P4p3#1` (`≡ P3p16#1`) | `p4-pg03-vale-iniciar` | `282 × 540` | `e9e6cdd729f5` | `embedded` | **No** (captura limpia) | `viaje-origen` oscuro con botón verde `INICIAR SERVICIO` |
| `P4p3#2` (`≡ P3p16#2`) | `p4-pg03-vale-finalizar` | `282 × 543` | `4796bfb328d6` | `embedded` | **No** (captura limpia) | `viaje-destino` oscuro con botón rojo `FINALIZAR` |
| `P4p4#1` (`≡ P3p17#1`) | `p4-pg04-completar-vale` | `427 × 818` | `0a3bd0d713e5` | `embedded` | **Sí** (flecha + recuadro en `Completar Vale`) | `completar-servicio` (vale sin empresa, `⚠ Por confirmar`) |
| `P4p5#1` (`≡ P3p18#1`) | `p4-pg05-form-vale` | `281 × 540` | `812e0562a155` | `embedded` | **No** (captura limpia) | `form-vale` (`Vales digitales Taxitel` con listas `+/✕`) |
| `P4p5#2` (`≡ P3p18#2`) | `p4-pg05-nota-adicional` | `352 × 137` | `0a496ed87606` | `embedded` | **No** (recorte limpio) | Detalle del campo `Nota adicional` con los 4 renglones de ejemplo |
| `P4p6#1` (`≡ P3p19#1`) | `p4-pg06-resumen-vale` | `277 × 536` | `ecccf08d8ce8` | `embedded` | **No** (captura limpia) | `completar-servicio` (vale completado `04`, `Editar Vale`, `COMPLETAR SERVICIO`) |

### 7.3 Procedimiento reproducible de 10 pasos para el pipeline de imágenes (`tools/pdf-extract/`)

1. **Verificación de fuentes PDF (`verify-sources`):** comprobar la presencia de los 4 archivos PDF y validar que sus hashes SHA-256 completos coincidan exactamente con la tabla de **§2.1**.
2. **Enumeración de objetos (`scan`):** recorrer cada página con `mupdf.Device.fillImage` registrando índice, matriz de transformación (`ctm`), ancho y alto en píxeles.
3. **Extracción directa sin pérdida (`method: "embedded"`):** volcar `image.toPixmap().asPNG()` para todas las capturas independientes, calculando su SHA-256.
4. **Composición de parche (`method: "composite"`):** en `P3·10` (`p3-pg10-cobrar-lista`), superponer con `sharp` el parche `P3p10#3` (`414×184`) escalado al ancho `335 px` en la franja superior de `P3p10#2` (`335×652`) tal como los posiciona la matriz del PDF (`bbox: [491,38,701,119]` sobre `[491,0,701,407]`), generando una única maestra fiel a la diapositiva.
5. **Recorte determinista de diapositivas aplanadas (`method: "crop"`):** únicamente para `P3·2`, `P3·3`, `P3·4`, `P3·5` y `P3·6`, aplicar `sharp(png).extract({ left, top, width, height })` con las coordenadas declaradas en el manifiesto (§7.2) para separar cada captura de teléfono del texto lateral de la diapositiva.
6. **Deduplicación por hash (`duplicateOf`):** para los 12 objetos duplicados (`P2p3#1`, `P3p11#1`, `P3p11#2`, `P3p15#1..P3p20#1`), registrar `duplicateOf` apuntando al ID canónico y no emitir un segundo archivo binario.
7. **Registro de marcas incrustadas (`annotationsBaked`):** marcar `true` o `false` según la columna verificada de **§7.2**.
8. **Optimización a producción (`optimize.mjs`):** convertir cada maestra PNG de `content-source/parteN/masters/` a `public/content/parteN/img/<id>.webp` (`quality: 88`, `effort: 6` en `sharp`), verificando que ninguna supere 200 KB (300 KB para láminas compuestas como `p2-pg04-distancias`).
9. **Generación de manifiesto y hoja de revisión (`manifest.json` + `review/index.html`):** escribir el manifiesto con hashes de entrada/salida y generar una página HTML estática local que muestre lado a lado el render de la página del PDF y la captura final con sus resaltados superpuestos.
10. **Auditoría automatizada (`verify.mjs` + `validate-content.mjs`):** fallar con código de salida `!= 0` si falta algún archivo, si un hash no coincide, si existe una imagen en `public/content/` sin entrada en `manifest.json` o si algún `rect` en `module.json` sale del rango `[0, 100]`.

### 7.4 Política definitiva para marcas rojas incrustadas, fidelidad visual y enmienda `CA-01`

1. **Conservación intacta de fuentes y maestras (`CA-01`):** los cuatro PDF originales y las maestras PNG extraídas en `content-source/` se conservan **intactos sin retoque ni alteración de píxeles**. En los archivos `.webp` derivados para `public/content/`, por aprobación de **`DA-26` (Opción B, 2026-11-26)**, `optimize.mjs` aplica **anonimización determinista** mediante `sharp` exclusivamente sobre regiones documentadas con nombres completos, fotografías, placas, direcciones y datos operativos identificables (documentado en `docs/ANONIMIZACION_IMAGENES.md` y `tools/pdf-extract/anonymization.rules.mjs`), conservando los elementos genéricos necesarios para la capacitación y sin reemplazar capturas por imágenes generadas por IA.
2. Cuando una captura tiene `annotationsBaked: false` (limpia, como `p1-pg03-no-disponible`, `p2-pg05-datos-servicio`, `p4-pg05-form-vale`), `HighlightOverlayComponent` dibuja el recuadro (`box`), halo pulsante (`pulse`) y etiqueta (`label`).
3. Cuando una captura tiene `annotationsBaked: true` (ya trae un recuadro o flecha roja dibujada en sus píxeles, como `p1-pg08-servicio-calle` o `p4-pg04-completar-vale`), el highlight configurado en `module.json` utiliza `kind: "pulse-halo"` o `kind: "badge-only"` exactamente sobre las coordenadas del recuadro original, aportando animación y accesibilidad sin superponer un segundo borde rojo desalineado.
4. En el **Simulador H-E2**, las pantallas son componentes Angular limpios (sin recuadros rojos pintados), y es el `TourOverlayComponent` del motor de recorridos quien resalta dinámicamente el botón real del DOM cuando se ejecuta un tour guiado.

---

## 8. Definición del Producto y Modos de Funcionamiento (Decisión Definitiva del Simulador: H-E2)

### 8.1 Distinción estricta de las cinco responsabilidades técnicas

En cumplimiento de la auditoría arquitectónica, el sistema prohíbe mezclar estas cinco operaciones, cada una asignada a un artefacto distinto:

| # | Operación técnica | Qué hace exactamente | Artefacto responsable | Modo donde opera |
|---:|---|---|---|---|
| **1** | **Mostrar una captura** | Renderiza un archivo `.webp` extraído del PDF dentro de un lienzo con relación de aspecto fija y límite de escala `1.3×`. | `ScreenCaptureComponent` (`src/app/engine/screen-capture/`) | Capacitación (y vista comparativa opcional) |
| **2** | **Resaltar una zona** | Dibuja una capa visual (recuadro, pulso, flecha, etiqueta o recorte *spotlight*) sobre una coordenada `%` o un nodo DOM sin interceptar la lógica de negocio. | `HighlightOverlayComponent` (sobre captura) / `TourOverlayComponent` (sobre DOM) | Capacitación y Tours en Exploración |
| **3** | **Detectar clic sobre una captura** | Posiciona un botón accesible (`<button>`) en coordenadas `%` sobre una captura estática y emite `hotspotClicked(hotspotId)`. **No muta ningún estado de Taxitel.** | `HotspotLayerComponent` (`src/app/engine/hotspot-layer/`) | Capacitación |
| **4** | **Ejecutar una acción en la app simulada** | Captura la interacción real del usuario con un control Angular vivo (pulsar `−` / `+`, agregar un pasajero con `+`, marcar un checkbox de vale, escribir una nota) y despacha un `SimulationEvent` tipado. | Componentes de pantalla/formulario en `src/app/features/exploration/screens/` | Exploración (Simulador H-E2) |
| **5** | **Cambiar el estado de la app simulada** | Evalúa la transición `(currentState, event, guard)` contra la máquina de estados finitos (`S01`–`S31`, `TR-01`–`TR-70`), ejecuta el reductor puro sobre `SimulationState` (actualizando saldo, tarifa cotizada, lista de pasajeros, tema claro/oscuro) y transiciona a `nextState`. | `SimulationEngineService` + `StateMachine` (`src/app/features/exploration/services/`) | Exploración (Simulador H-E2) |

### 8.2 Evaluación comparativa de alternativas para el Simulador (`E1` vs. `E2` vs. `H-E2`)

En la v1.1 (cuando solo se conocía PARTE 1) se planteó preliminarmente `E1` (prototipo sobre capturas estáticas). El análisis de las PARTES 2, 3 y 4 demostró que la aplicación Taxitel incluye **interacciones con estado dinámico y entrada de datos** que una imagen estática no puede soportar:
- En **PARTE 2 (`P2·5`)**: el conductor incrementa o decrementa el precio propuesto (`S/ 21.50`) con los botones **`−`** y **`+`** antes de pulsar `ACEPTAR`.
- En **PARTE 3 (`P3·4`, `P3·8`, `P3·10–13`)**: el conductor activa el switch **`Sólo Vales`** (que filtra la lista de viajes en tiempo real), abre selectores de fecha `Desde`/`Hasta`, filtra normas de conducta por palabra clave o gravedad (`Objetivo`, `Leves (12)`, `Graves (28)`, `Muy Graves (17)`), marca casillas de verificación de vales confirmados (`S/ 54.00`, `S/ 63.00`, `S/ 72.00`) que suman dinámicamente el **`Total seleccionado`** y abonan al **`SALDO ACTUAL`**, y conmuta el tema completo entre **Modo Nocturno y Modo Claro**.
- En **PARTE 4 (`P4·4–6`)**: el conductor selecciona una **Empresa** en un desplegable, agrega y elimina dinámicamente filas en **`Nombres de pasajeros`** (`+` / `✕`) y **`Destinos`** (`+` / `✕`), redacta la **`Nota adicional`**, califica con **1 a 5 estrellas** al pasajero y ve reflejado el resumen (`2 pasajeros`, `4 destinos`, iniciales `MG`/`AU`) antes de pulsar `COMPLETAR SERVICIO`.

| Criterio de evaluación | **E1** — Prototipo sobre capturas estáticas | **E2** — UI 100 % reconstruida sin activos del PDF | **H-E2 (Híbrida Seleccionada)** — UI reconstruida en Angular/SCSS + activos visuales del PDF + referencia cruzada |
|---|---|---|---|
| **Fidelidad visual con la app Taxitel** | Alta en pantallas fijas, pero rota al interactuar | Media si se redibujan íconos/mapas desde cero | **Muy alta**: replica layout, colores, tipografía y reutiliza avatares, íconos, logos y mapas recortados de las maestras del PDF |
| **Simulación de formularios (`form-vale`, cotizador `−/+`, checkboxes `cobrar-vales`)** | ❌ Imposible (los textos están congelados en el bitmap) | ✅ Totalmente funcional | ✅ **Totalmente funcional** con validación didáctica en tiempo real |
| **Cambio dinámico de tema (Modo Nocturno ↔ Modo Claro, `P3·13`)** | ❌ Requeriría dos capturas por cada pantalla (no existen en los PDF) | ✅ Mediante variables CSS | ✅ **Instantáneo** en las 28 vistas mediante tokens CSS (`[data-sim-theme="light"\|"dark"]`) |
| **Cambios de estado y datos coherentes entre pantallas** | ❌ Un vale llenado o un saldo recargado no se refleja en la siguiente captura | ✅ Estado reactivo único | ✅ **Estado reactivo único (`SimulationState`)**: lo que el conductor llena en `form-vale` o recarga en `cobrar-vales` actualiza la tarjeta resumen y el `SALDO ACTUAL` del menú |
| **Integración con *Interactive Product Tour* (§9.4)** | Solo por coordenadas `%` | Por selectores `[data-tour-id]` en botones reales | ✅ **Dual**: soporta `[data-tour-id]` sobre botones y campos reales, validando condiciones de estado (`CONDICIONAL`) |
| **Mantenimiento y extensión** | Frágil ante cambios de flujo | Alto si no se parametriza | **Óptimo**: componentes de pantalla desacoplados + máquina de estados declarativa en JSON/TS |

### 8.3 Decisión definitiva: Arquitectura Híbrida `H-E2` (`DA-04`, `DA-18`)

1. **Por qué se selecciona:** es la única arquitectura que permite cumplir simultáneamente el requisito de **simulación funcional real** (formularios de vales, cotizador `−/+`, suma de recargas, filtros de historial y cambio de modo nocturno/claro) y el requisito de **fidelidad estricta a los documentos PDF**.
2. **Qué responsabilidades tiene:**
   - Renderizar dentro de `PhoneFrameComponent` las 28 vistas del catálogo de **§3.1** como componentes Angular ligeros: en móviles (`< 768px`) se presenta a ancho fluido sin bisel decorativo para evitar la sensación incómoda de un "teléfono dentro de otro teléfono", y en tablet/escritorio (`≥ 768px`) adopta el marco telefónico escalable (`360–390 px`).
   - Utilizar como recursos gráficos (logo Taxitel, cara dormida `ZZZ`, íconos de enchufe verde y pasajero azul, ilustración de mano con señal de alerta, mapas estáticos de Arequipa, íconos de Yape y Waze) los recortes exactos extraídos de las maestras de los PDF.
   - Ejecutar todas las acciones a través de `SimulationEngineService` y la máquina de estados de **§13**.
   - Incluir en la barra superior del simulador un botón **"Ver captura original del PDF"** que abre en un panel lateral o superpuesto la captura exacta de la página del PDF correspondiente al estado actual (`sourceRef`), garantizando contraste visual 1:1.
3. **Qué limitaciones deliberadas tiene (Seguridad por diseño):**
   - No ejecuta geolocalización real ni carga SDKs externos de Google Maps o Waze (usa un lienzo de mapa vectorial/raster local con los marcadores de `P2·5–6` y `P4·2`).
   - Los botones externos (`Waze`, `Google Maps`, `Llamar al pasajero 📞`, `A50 / Enviar emergencia`, `RECARGAR`, `CERRAR SESIÓN`) ejecutan **simulaciones locales seguras** dentro del contenedor y muestran confirmación didáctica sin salir de la aplicación.

### 8.4 Soporte dual de tema (Modo Claro y Modo Nocturno)

Conforme a `P3·13`, el simulador soporta ambos esquemas cromáticos mediante tokens CSS aplicados al contenedor `.sim-phone-viewport[data-sim-theme]`:

| Token CSS | Valor en Modo Claro (`light` — PARTES 1 y 2) | Valor en Modo Nocturno (`dark` — PARTES 3 y 4) | Uso |
|---|---|---|---|
| `--sim-bg-surface` | `#FFFFFF` | `#1C2230` | Fondo de pantallas, menú lateral y tarjetas |
| `--sim-bg-elevated` | `#F5F7FA` | `#262E40` | Tarjetas secundarias, filas de tablas y formularios |
| `--sim-text-primary` | `#1A1D24` | `#F3F5F8` | Textos principales, importes y títulos |
| `--sim-text-secondary` | `#5E6675` | `#A0AAB8` | Referencias entre corchetes `[SEMIRURAL PACHACUTEC]`, subtítulos |
| `--sim-header-bg` | `#19A938` (en lista/menú claro) / `#FFFFFF` | `#1E2536` | Barra superior y cabecera del menú lateral |
| `--sim-state-red` | `#F52D1C` | `#F52D1C` | Fondo `NO DISPONIBLE`, botones `FINALIZAR` y `COMPLETAR SERVICIO` |
| `--sim-state-green` | `#19A938` | `#19A938` | Estado `Disponible`, `INICIAR SERVICIO`, `ACEPTAR`, franja `SALDO ACTUAL` |
| `--sim-state-blue` | `#2395F3` | `#2D7BE5` | Fondo `SERVICIO DE CALLE`, botones `EN SITIO` y `Completar Vale` |
| `--sim-state-amber` | `#F5A623` | `#F5A623` | Botón central `⇄`, panel amarillo de `oferta-vale`, estrellas `★` |

---

## 9. Arquitectura de Software Definitiva

### 9.1 Arquitectura general por capas, módulos y flujo de datos

La aplicación es una **Single Page Application (SPA) modular en Angular 22.3 (Standalone + Signals + Zoneless)** organizada en cinco capas con reglas de dependencia unidireccionales estrictas:

```mermaid
flowchart TB
    subgraph L1["1. Capa de Presentación de Ruta (src/app/features/)"]
        HOME["home/\nHomeComponent"]
        MODS["module-list/\nModuleListComponent"]
        TRAIN["training/\nTrainingPlayerComponent"]
        EXPL["exploration/\nExplorerShellComponent\n+ ScreenRendererComponent\n+ 14 Screen/Dialog/Form Components"]
    end

    subgraph L2["2. Motor Interactive Product Tour (src/app/tour/)"]
        TE["TourEngineService"]
        TOV["TourOverlayComponent"]
        TTT["TourTooltipComponent"]
        TPR["TourProgressComponent"]
        TTR["TourTargetResolverService"]
        TAH["TourActionHandlerService"]
    end

    subgraph L3["3. Motor Visual de Capturas (src/app/engine/)"]
        SC["ScreenCaptureComponent"]
        HLO["HighlightOverlayComponent"]
        HSL["HotspotLayerComponent"]
        PF["PhoneFrameComponent"]
    end

    subgraph L4["4. Núcleo de Simulación (src/app/features/exploration/services/)"]
        SIMENG["SimulationEngineService"]
        SM["StateMachine (Pura: 31 estados / 70 transiciones)"]
        SIMRULE["SimulationRulesValidator"]
    end

    subgraph L5["5. Capa Core y Contratos (src/app/core/)"]
        CS["ContentService"]
        PS["ProgressService (ProgressStore -> LocalStorage)"]
        MOD["models/ (16 contratos TypeScript)"]
    end

    HOME --> CS
    HOME --> PS
    MODS --> CS
    MODS --> PS
    TRAIN --> L2
    TRAIN --> L3
    TRAIN --> CS
    TRAIN --> PS
    EXPL --> L2
    EXPL --> L3
    EXPL --> L4
    EXPL --> CS
    EXPL --> PS
    L2 --> TTR
    L2 --> TAH
    L2 --> MOD
    L3 --> MOD
    L4 --> MOD
    CS --> MOD
    PS --> MOD
```

**Reglas de dependencia entre módulos (de cumplimiento obligatorio para Sonnet):**
1. `core/` no importa nada de `engine/`, `tour/` ni `features/`.
2. `engine/` (visor de capturas, overlays, hotspots y marco de teléfono) solo depende de `core/models/`. No conoce rutas, ni `ProgressService`, ni reglas de Taxitel.
3. `tour/` (motor *Interactive Product Tour*) solo depende de `core/models/`. **No importa `SimulationEngineService` ni contiene reglas de Taxitel**; se comunica con el anfitrión (`TrainingPlayerComponent` o `ExplorerShellComponent`) mediante callbacks/signals de `TourActionHandlerService`.
4. `features/training/` y `features/exploration/` nunca se importan entre sí; comparten `core/`, `engine/` y `tour/`.

### 9.2 Arquitectura del Modo Capacitación (`src/app/features/training/`)

> **Consolidación respecto a v1.1 (`DA-19`):** en la v1.1 existían cuatro componentes específicos (`StepViewerComponent`, `InstructionPanelComponent`, `StepNavigationComponent`, `ProgressBarComponent`). En v2.1, para que la experiencia estilo Canva (*Interactive Product Tour*) sea uniforme entre el Modo Capacitación y el Modo Exploración, la ventana explicativa, los botones `Anterior / Siguiente / Omitir / Finalizar` y la barra de progreso son renderizados por el motor reutilizable `tour/` (`TourTooltipComponent`, `TourOverlayComponent`, `TourProgressComponent`), mientras que `TrainingPlayerComponent` y `CaptureStageComponent` (evolución de `StepViewerComponent`) gestionan las capturas del PDF.

| Componente / Servicio | Dueño de la lógica | Responsabilidad exacta | Qué recibe (`input()` / parámetros) | Qué emite (`output()` / retorno) | De qué depende | Qué NO debe modificar | Dónde vive la lógica |
|---|---|---|---|---|---|---|---|
| **`ModuleListComponent`** | Sí (vista catálogo) | Mostrar los 4 módulos de capacitación, su progreso (`0–100 %`), acceso directo al Modo Capacitación y acceso a las misiones del Modo Exploración. | Datos de `ContentService.getModules()` y `ProgressService.state()` | Navegación de ruta a `/capacitacion/:moduleId/paso/:n` o `/exploracion` | `ContentService`, `ProgressService`, `Router` | No muta `localStorage` directamente ni carga `module.json` completos | `features/module-list/` |
| **`TrainingPlayerComponent`** | **Sí (orquestador del Modo Capacitación)** | Sincronizar la ruta `/capacitacion/:moduleId/paso/:stepIndex`, cargar `TrainingModule`, convertir sus pasos al contrato `TourConfig`, iniciar `TourEngineService`, escuchar aciertos/errores de `HotspotLayerComponent` y registrar el avance en `ProgressService`. | Parámetros de ruta `moduleId: string`, `stepIndex: number` | Navegación de ruta al cambiar de paso; llamadas a `ProgressService.markStepCompleted()` | `ContentService`, `ProgressService`, `TourEngineService`, `CaptureStageComponent`, `ProcedureIndexComponent` | No calcula posiciones CSS de tooltips ni accede a `localStorage` sin `ProgressService` | `features/training/training-player/` |
| **`CaptureStageComponent`** *(reemplaza a `StepViewerComponent` de v1.1)* | No (presentación de lienzo) | Distribuir de 1 a 3 capturas del paso activo dentro del escenario (en móvil muestra pestañas táctiles y cambia automáticamente al resultado al pulsar el hotspot; en tablet/escritorio muestra las capturas lado a lado) e instanciar `ScreenCaptureComponent` por cada captura. | `captures = input.required<Capture[]>()` · `activeHotspotId = input<string \| null>(null)` · `interactive = input<boolean>(false)` | `hotspotSelected = output<string>()` | `ScreenCaptureComponent`, `PhoneFrameComponent` | No decide si el hotspot es correcto ni avanza de paso | `features/training/capture-stage/` |
| **`ProcedureIndexComponent`** | No (presentación de índice) | Mostrar el acordeón lateral/desplegable de procedimientos y pasos del módulo, indicando completados, actual y bloqueados según la regla `DA-09`. | `procedures = input.required<Procedure[]>()` · `steps = input.required<Step[]>()` · `currentStepId = input.required<string>()` · `completedStepIds = input.required<ReadonlySet<string>>()` · `moduleCompleted = input<boolean>(false)` | `stepSelected = output<number>()` | Modelos de `core/models/` | No navega por sí mismo; emite el índice al `TrainingPlayerComponent` | `features/training/procedure-index/` |
| **`ScreenCaptureComponent`** | No (motor visual compartido) | Renderizar una imagen `.webp` con `width`/`height` nativos, `decoding="async"`, carga `lazy` opcional, tope `1.3×` (`DA-24`) con prioridad de espacio vertical en móvil y emitir clics de hotspots. | `capture = input.required<Capture>()` · `interactive = input<boolean>(false)` · `showHighlights = input<boolean>(true)` · `lazy = input<boolean>(false)` | `hotspotClicked = output<string>()` | `HighlightOverlayComponent`, `HotspotLayerComponent` | No conoce qué paso está activo ni reglas de negocio | `engine/screen-capture/` |
| **`HighlightOverlayComponent`** | No (motor visual compartido) | Dibujar los resaltados (`box`, `pulse`, `pulse-halo`, `arrow`, `label`, `badge-only`) en `%` sobre la captura, adaptando el renderizado a `annotationsBaked` (§7.4). | `highlights = input.required<Highlight[]>()` · `annotationsBaked = input<boolean>(false)` | Ninguno (puramente visual, `pointer-events: none`) | Modelos `Highlight` | No intercepta clics ni gestiona estado | `engine/highlight-overlay/` |
| **`HotspotLayerComponent`** | No (motor visual compartido) | Renderizar botones `<button type="button">` transparentes y accesibles en coordenadas `%` (`left`, `top`, `width`, `height`) con `aria-label` y `data-tour-id`, además de capturar clics fuera de las zonas cuando `interactive` es `true`. | `hotspots = input.required<Hotspot[]>()` · `enabled = input<boolean>(false)` | `hotspotTriggered = output<Hotspot>()` · `backgroundClicked = output<{xPercent: number; yPercent: number}>()` | Modelos `Hotspot` | No evalúa `hotspot.correct` (esa validación la hace `TourActionHandlerService` / `TrainingPlayerComponent`) | `engine/hotspot-layer/` |

### 9.3 Arquitectura del Modo Exploración y Simulador H-E2 (`src/app/features/exploration/`)

El Modo Exploración reproduce la aplicación Taxitel en un entorno 100 % controlado. Ningún botón es decorativo: todo control visible en las capturas dispara un evento real sobre la máquina de estados (§13).

| Artefacto | Tipo y ubicación | Dueño de la lógica | Responsabilidad, entradas, salidas y aislamiento |
|---|---|---|---|
| **`ExplorerShellComponent`** | Componente ruta (`features/exploration/explorer-shell/`) | Orquestador de vista de Exploración | Renderiza la barra de herramientas del simulador (selector de escenario inicial, selector de Tour guiado / Exploración libre, switch de tema Claro/Nocturno, botón *"Ver captura PDF original"*, botón *"Reiniciar simulación"*), el marco `PhoneFrameComponent` con `ScreenRendererComponent` y el panel lateral de contexto y avisos `DOC/INF/PEN`. |
| **`SimulationEngineService`** | Servicio con estado Signal (`features/exploration/services/simulation-engine.service.ts`) | **Sí (único dueño del estado vivo del simulador)** | Mantiene `readonly state = signal<SimulationState>(INITIAL_SIM_STATE)`, `readonly currentScreen = computed(...)`, `readonly activeModal = computed(...)` y `readonly lastTransition = signal<SimulationTransition \| null>(null)`. Expone `dispatch(event: SimulationAction): TransitionResult`, `loadScenario(scenarioId: string): void` y `reset(): void`. Delega la transición pura en `StateMachine.transition(state, event)` y notifica a `TourActionHandlerService` cada evento ejecutado. |
| **`StateMachine`** | Clase/módulo puro sin dependencias de Angular (`features/exploration/services/state-machine.ts`) | **Sí (lógica de transiciones `S01`–`S31` y `TR-01`–`TR-70`)** | Función pura `evaluateTransition(state: SimulationState, action: SimulationAction, catalog: SimulationTransition[]): TransitionResult`. Evalúa guardas (`SimulationRules`), calcula el nuevo `SimulationState` inmutable y devuelve la clasificación (`DOC`, `INF`, `PEN`) y la referencia de evidencia (`Doc·Pág`) de la transición aplicada. Facilita pruebas unitarias al 100 % sin DOM. |
| **`SimulationRules`** | Módulo puro de validaciones y cálculos (`features/exploration/services/simulation-rules.ts`) | **Sí (reglas operativas de Taxitel en simulación)** | Implementa: (a) cálculo de ajuste de cotización `−` / `+` con paso configurable (`S/ 0.50` por defecto, marcado `INF`, `RV-03`), (b) validación del formulario `Vales digitales Taxitel` (empresa seleccionada ≠ vacío, ≥ 1 pasajero no vacío, ≥ 1 destino no vacío, detector didáctico de palabras no recomendadas en `Nota adicional` según `RN-56`), (c) suma dinámica de vales marcados en `Cobrar vales` (`totalSelected`), (d) cálculo de ventana móvil de 7 días e indicador de comisión 2 % (`RN-40`, `RN-41`). |
| **`ScreenRendererComponent`** | Componente (`features/exploration/screen-renderer/`) | Despachador visual | Lee `SimulationEngineService.state().currentStateId` y `activeModalId`; renderiza mediante `@switch` el componente de pantalla activa (`S01`–`S27`) y, si existe, superpone el componente de diálogo modal (`S28`–`S31`) o el drawer `MenuLateralDrawerComponent` (`S19`). |
| **Componentes de Pantallas Operativas (6)** | `features/exploration/screens/` | Presentación interactiva (emiten `SimulationAction`) | 1. `AndroidHomeScreenComponent` (`S01`: escritorio con ícono `Conductor`) · 2. `IdleStatusScreenComponent` (`S02` `no-disponible`, `S03` `disponible-espera`, `S05` `servicio-calle` + `BottomActionBarComponent`) · 3. `OffersListScreenComponent` (`S04` `disponible-lista` con tarjetas `OfferCardComponent`) · 4. `ServiceQuoteScreenComponent` (`S06` `datos-servicio` con `− S/ +` y `S07` `esperando-cliente` con barra de espera y simulador de respuesta del cliente) · 5. `CorporateVoucherOfferScreenComponent` (`S08` `oferta-vale` con panel amarillo y botón `Rechazar`) · 6. `ActiveTripScreenComponent` (`S09` `EN SITIO`, `S10` `INICIAR SERVICIO`, `S11` `Destino / FINALIZAR`, `S12` `servicio-calle-en-curso`, `S13` `info-viaje` con `Cancelar viaje ✕`). |
| **Componentes de Cierre y Formularios (3)** | `features/exploration/screens/` | Presentación y formularios con Signals | 7. `CompleteServiceScreenComponent` (`S14` precio sugerido `S/ 6.50`, `S15` cierre de vale sin empresa con alerta `⚠ Falta seleccionar la empresa para completar el vale.`, `S17` resumen de vale completado con selector de 1–5 estrellas y campo observación) · 8. `DigitalVoucherFormScreenComponent` (`S16` `form-vale`: desplegable `Empresa`, listas dinámicas `Nombres de pasajeros` y `Destinos` con botones `+` y `✕`, área `Nota adicional` con asistente de formato por espera/carga/mensajería/peaje y botón `Guardar preliminar`) · 9. `OperatorChatScreenComponent` (`S18` `mensajes`: historial de avisos de despacho + envío local de mensaje). |
| **Componentes del Menú Hamburguesa (6)** | `features/exploration/screens/menu/` | Presentación interactiva del menú | 10. `MenuLateralDrawerComponent` (`S19`: cabecera con conductor, unidad, estado, `★ 4.97`, `SALDO ACTUAL`, 8 ítems, switch de Modo Nocturno/Claro y `CERRAR SESIÓN`) · 11. `ProfileScreenComponent` (`S20` con switch `"Visualizar solicitudes de envíos"`) · 12. `HistoryScreenComponent` (`S21` con switch `"Sólo Vales"` y selector de fechas `Desde`/`Hasta`) · 13. `AirportArrivalsScreenComponent` (`S22` vuelos AQP con pestañas `Salidas`/`Llegadas`) · 14. `ReportsScreenComponent` (`S23` submenú `Informes`, `S24` tablas `Claves` y `Zonas de Trabajo`, `S25` `Normas de Conducta` con buscador y 5 chips de filtro) · 15. `RechargesScreenComponent` (`S26` `Pagos y recargas` y `S27` `Cobrar vales` con conmutador didáctico vista vacía / vista con vales, checkboxes y botón `RECARGAR`). |
| **Componentes de Diálogos Modales (4) y Banner de Transparencia (1)** | `features/exploration/dialogs/` | Presentación modal | `ChangeStateDialogComponent` (`S28`), `EmergencyAlertDialogComponent` (`S29`), `ConfirmFinishDialogComponent` (`S30`), `RechargeSuccessDialogComponent` (`S31`) y `UnconfirmedBehaviorBannerComponent` (muestra la clasificación `INF` o `PEN` de la última transición y permite elegir caminos alternativos en puntos no documentados). |

### 9.4 Arquitectura del Motor Reutilizable *Interactive Product Tour* (`src/app/tour/`)

El motor de recorridos está diseñado como una librería interna agnóstica del dominio (`src/app/tour/`). No contiene ninguna referencia a Taxitel, tarifas ni vales: recibe una configuración declarativa `TourConfig` y guía al usuario paso a paso sobre cualquier vista (capturas estáticas o componentes DOM vivos).

```mermaid
sequenceDiagram
    autonumber
    actor U as Conductor (Usuario)
    participant Host as Host (TrainingPlayer o ExplorerShell)
    participant TE as TourEngineService
    participant TR as TourTargetResolverService
    participant TO as TourOverlayComponent + TourTooltipComponent
    participant TH as TourActionHandlerService

    Host->>TE: startTour(tourConfig, initialStepIndex)
    TE->>TR: resolveTarget(step.target)
    TR-->>TE: TargetBox {rectPx, elementRef, scrollNeeded}
    alt scrollNeeded == true
        TR->>TR: scrollIntoView({behavior: 'smooth', block: 'center'})
    end
    TE->>TO: updateSpotlight(TargetBox) + positionTooltip(TargetBox, placement)
    TO-->>U: Muestra recorte iluminado + ventana emergente + progreso

    alt Paso EXPLICATIVO
        U->>TO: Clic en "Siguiente" (o tecla → / Enter)
        TO->>TE: nextStep()
    else Paso PRACTICO
        U->>TH: Interactúa con el target (clic en hotspot o botón DOM)
        TH->>TE: notifyAction(actionPayload)
        alt Acción válida (coincide con expectedAction)
            TE->>TO: showSuccessFeedback() -> nextStep()
        else Acción incorrecta o clic fuera
            TE->>TO: showErrorFeedback(step.errorMessage) + pulseTarget()
        end
    else Paso CONDICIONAL
        U->>Host: Interactúa con formulario / estado del simulador
        Host->>TH: evaluateCondition(conditionId, currentContext)
        TH-->>TE: conditionMet = true
        TE->>TO: Unlock & autoAdvance / enableNext()
    end
```

**Responsabilidades y mecánica interna de los 8 artefactos del motor `tour/`:**

1. **`TourEngineService` (`tour-engine.service.ts`):**
   - Máquina de estados del recorrido: `status: 'idle' | 'running' | 'paused' | 'completed'`, `currentTour = signal<TourConfig | null>(null)`, `currentStepIndex = signal<number>(0)`, `currentStep = computed(...)`, `stepAttemptErrors = signal<number>(0)`, `lastFeedback = signal<TourFeedback | null>(null)`.
   - Métodos: `start(config: TourConfig, startAt?: number)`, `next()`, `prev()`, `skipStep()`, `goToStep(index: number)`, `restart()`, `finish()`.
   - Regla de desbloqueo: en un paso `EXPLICATIVO`, el botón `Siguiente` está habilitado de inmediato. En un paso `PRACTICO` o `CONDICIONAL`, `Siguiente` permanece bloqueado hasta que `TourActionHandlerService` confirme la acción o condición; si el paso permite omisión (`allowSkip: true`), el usuario puede pulsar `Omitir práctica`, lo cual registra el paso como `skipped` y avanza.
2. **`TourTargetResolverService` (`tour-target-resolver.service.ts`):**
   - Soporta **dos tipos de objetivo (`TourTarget`)**:
     - `kind: 'capture-rect'`: recibe `{ captureId, rect: { x, y, w, h } }` (en porcentaje `0–100`), localiza el contenedor DOM `[data-capture-id="<captureId>"]` y convierte el porcentaje a píxeles reales de pantalla (`DOMRect`) multiplicando por el `getBoundingClientRect()` actual de la imagen renderizada.
     - `kind: 'dom-selector'`: localiza el elemento vivo del simulador mediante `[data-tour-id="<targetId>"]` y obtiene su `getBoundingClientRect()`.
   - Mantiene un `ResizeObserver` sobre el elemento objetivo y listeners pasivos de `resize`/`scroll` más `window.visualViewport` (`src/app/tour/viewport.utils.ts`) con `requestAnimationFrame` para recalcular `TargetBox` en tiempo real cuando cambia la orientación o el teclado virtual reduce la altura visible en móviles.
   - **Desplazamiento automático (*Auto-scroll*):** si el `TargetBox` queda parcial o totalmente fuera del viewport visible (margen de seguridad de `24 px`), invoca `element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center', inline: 'nearest' })` y vuelve a medir el `DOMRect` tras estabilizarse el scroll.
3. **`TourOverlayComponent` (`tour-overlay.component.ts`):**
   - Oscurece el resto de la interfaz mediante un `<svg class="tour-backdrop-svg">` a pantalla completa con una máscara `<mask>` (o `clip-path: polygon(...)`) que deja una **ventana transparente (*spotlight*)** con `padding: 6px` y `border-radius: 8px` alrededor del `TargetBox`.
   - En pasos `PRACTICO` y `CONDICIONAL`, la ventana transparente tiene `pointer-events: none` para dejar pasar los clics directamente al botón o hotspot real situado debajo, mientras que la zona oscurecida exterior intercepta clics erróneos y dispara `onOutsideClick()`, mostrando retroalimentación didáctica (*"Toca el elemento resaltado para continuar"*).
4. **`TourTooltipComponent` (`tour-tooltip.component.ts`):**
   - Algoritmo de posicionamiento determinista sin librerías externas: evalúa la posición preferida del paso (`preferredPlacement: 'right' | 'left' | 'bottom' | 'top' | 'auto'`) y comprueba colisiones contra `window.innerWidth` y `window.innerHeight` (margen mínimo `12 px`). Si no cabe en la posición preferida, rota en orden `bottom → top → right → left`; en pantallas móviles (`< 768px`), si el objetivo ocupa más del 55 % del alto, se acopla como *bottom sheet* o *top sheet* fijo sin tapar el `TargetBox`.
   - Muestra: insignia de modalidad (`Explicación`, `Práctica: toca el control`, `Misión interactiva`), título del paso, cuerpo explicativo, lista de consejos (`tips`), mensaje de retroalimentación de error/éxito (`aria-live="assertive"`), cita de fuente (`Fuente: PARTE_2.pdf, pág. 5`) y botonera (`Anterior`, `Omitir`, `Siguiente` / `Finalizar`).
5. **`TourProgressComponent` (`tour-progress.component.ts`):**
   - Muestra la barra de progreso segmentada por procedimiento, el contador `"Paso X de N"`, el indicador de pasos completados vs. omitidos y el botón de reinicio del recorrido.
6. **`TourActionHandlerService` (`tour-action-handler.service.ts`):**
   - Puente desacoplado de validación: recibe eventos desde `HotspotLayerComponent` (en Modo Capacitación) o desde `SimulationEngineService` (en Modo Exploración) y los compara contra la regla declarativa del paso actual:
     - En modalidad `PRACTICO`: valida que `event.targetId === step.expectedTargetId` (o `event.actionType === step.expectedActionType`).
     - En modalidad `CONDICIONAL`: evalúa un predicado declarativo `TourCondition` sobre un diccionario de contexto suministrado por el host (p. ej., `{ field: 'voucherForm.passengers.length', operator: 'gte', value: 2 }` o `{ field: 'currentStateId', operator: 'eq', value: 'S17' }`).
7. **`TourConfig` y `TourStep` (`core/models/tour.model.ts`):**
   - Modelos de datos para las 3 modalidades (`EXPLICATIVO`, `PRACTICO`, `CONDICIONAL`), especificados al detalle en **§10.2** (contratos #8–#10).
8. **Recuperación y persistencia del recorrido:**
   - Cada vez que el usuario avanza de paso, `TourEngineService` emite `stepChanged` para que el host guarde `lastStepIndex` en `ProgressService`. Al reabrir un módulo o tour incompleto, se ofrece reanudar exactamente en el último paso pendiente o reiniciar desde el paso 1.

### 9.5 Matriz de reutilización entre Modo Capacitación y Modo Exploración

| Artefacto | Ubicación | ¿Se usa en Modo Capacitación? | ¿Se usa en Modo Exploración? | Justificación de reutilización o separación |
|---|---|---|---|---|
| `TourEngineService`, `TourOverlayComponent`, `TourTooltipComponent`, `TourProgressComponent`, `TourTargetResolverService`, `TourActionHandlerService` | `src/app/tour/` | ✅ **Sí** (guía los 41 pasos sobre capturas) | ✅ **Sí** (guía las misiones prácticas sobre el simulador vivo) | Un único motor de recorridos para toda la aplicación; cero duplicación de tooltips, spotlight o barras de progreso. |
| `PhoneFrameComponent` | `src/app/engine/phone-frame/` | ✅ **Sí** (enmarca las capturas a escala ≤ 1.3×) | ✅ **Sí** (enmarca las pantallas reconstruidas del simulador) | Garantiza proporción móvil consistente en escritorio y tablet. |
| `ScreenCaptureComponent`, `HighlightOverlayComponent`, `HotspotLayerComponent` | `src/app/engine/` | ✅ **Sí** (lienzo principal de cada paso) | ✅ **Sí** (en el modal/panel *"Ver captura original del PDF"*) | El simulador permite contrastar cualquier pantalla reconstruida contra la captura original del PDF. |
| `ContentService`, `ProgressService` (`ProgressStore`) | `src/app/core/services/` | ✅ **Sí** | ✅ **Sí** | Carga unificada de JSON y persistencia unificada del progreso. |
| `TrainingPlayerComponent`, `CaptureStageComponent`, `ProcedureIndexComponent` | `src/app/features/training/` | ✅ **Sí** | ❌ No | Exclusivos del recorrido secuencial por páginas/procedimientos de los manuales PDF. |
| `ExplorerShellComponent`, `SimulationEngineService`, `StateMachine`, `ScreenRendererComponent`, 15 componentes de pantallas/menú y 4 diálogos | `src/app/features/exploration/` | ❌ No | ✅ **Sí** | Exclusivos de la simulación con estado vivo (`S01`–`S31`). |

---

## 10. Modelos de Datos y Contratos TypeScript / JSON

### 10.1 Separación de los cinco dominios de datos

1. **Contenido estático de capacitación (`public/content/modules.json` y `public/content/parte1..4/module.json`):** textos pedagógicos, referencias a páginas de los PDF, capturas, resaltados y hotspots de los 4 módulos.
2. **Configuración del simulador (`public/content/simulation/simulation-config.json` + catálogo tipado en `features/exploration/data/`):** definición declarativa de los 31 estados, las 70 transiciones y los parámetros de `SimulationRules`.
3. **Configuración de recorridos guiados (`public/content/tours/tours.json`):** definición de las misiones interactivas (`TourConfig`) que se ejecutan sobre el simulador en el Modo Exploración (los módulos de capacitación generan su `TourConfig` directamente desde `module.json`).
4. **Progreso del usuario (`localStorage` clave `taxitel.progress.v1`):** estado mutable local del conductor gestionado exclusivamente por `ProgressService`.
5. **Datos semilla de simulación (`public/content/simulation/seed-data.json`):** ofertas de viaje de Arequipa (`GREMCOR CENTRO EMPRESARIAL`, `AV. NICOLAS DE PIEROLA 2`, `JUNIN MZ.5 - LT.1 → AEROPUERTO`), mensajes de la operadora (`NAVE PARA PRODISE...`), vuelos AQP (`LA2043`, `LP2043`), tablas de `Claves` (1–11) y `Zonas de Trabajo` (1–11), normas de conducta y vales de `KOMATSU MITSUI` (`S/ 54.00`, `S/ 63.00`, `S/ 72.00`), extraídos literalmente de los PDF.

### 10.2 Especificación de los 16 contratos TypeScript (`src/app/core/models/`)

Todos los contratos se declaran con propiedades `readonly` y tipado estricto (`strict: true`, sin `any`).

```typescript
// ============================================================================
// 1. SourceReference (src/app/core/models/source-reference.model.ts)
// ============================================================================
export type PdfDocumentName = 'PARTE_1.pdf' | 'Parte_2_ok.pdf' | 'PARTE_3_ok.pdf' | 'PARTE_4_ok.pdf';
export type KnowledgeClassification = 'DOC' | 'INF' | 'PEN';

export interface SourceReference {
  readonly document: PdfDocumentName;            // Obligatorio. Nombre canónico del PDF.
  readonly page: number;                         // Obligatorio. Entero >= 1 y <= 20.
  readonly duplicateSources?: readonly {         // Opcional. Páginas equivalentes en otros PDF (ej. P3·15 ≡ P4·2).
    readonly document: PdfDocumentName;
    readonly page: number;
  }[];
  readonly classification: KnowledgeClassification; // Obligatorio. DOC | INF | PEN.
  readonly evidenceNote?: string;                // Opcional. Cita textual o nota de evidencia.
}

// ============================================================================
// 2. Module / ModuleIndexEntry (src/app/core/models/module.model.ts)
// ============================================================================
export type ModuleId = 'parte1' | 'parte2' | 'parte3' | 'parte4';
export type PublicationStatus = 'published' | 'draft';

export interface ModuleIndexEntry {
  readonly id: ModuleId;                         // Obligatorio. Identificador único de ruta.
  readonly order: 1 | 2 | 3 | 4;                 // Obligatorio. Orden pedagógico.
  readonly title: string;                        // Obligatorio. No vacío.
  readonly summary: string;                      // Obligatorio. Resumen para la tarjeta de inicio.
  readonly icon: string;                         // Obligatorio. Identificador de ícono SVG local.
  readonly sourceDocument: PdfDocumentName;      // Obligatorio. PDF primario.
  readonly pageRange: readonly [number, number]; // Obligatorio. Rango de páginas cubiertas.
  readonly totalProcedures: number;              // Obligatorio. Entero > 0.
  readonly totalSteps: number;                   // Obligatorio. Entero > 0.
  readonly estimatedMinutes: number;             // Obligatorio. Entero > 0.
  readonly contentUrl: string;                   // Obligatorio. Ruta a /content/parteN/module.json.
  readonly relatedTourId: string;                // Obligatorio. ID de la misión del simulador asociada.
  readonly status: PublicationStatus;            // Obligatorio.
}

export interface TrainingModule {
  readonly id: ModuleId;                         // Obligatorio. Coincide con ModuleIndexEntry.id.
  readonly schemaVersion: 2;                     // Obligatorio. Constante 2 para v2.1.
  readonly title: string;                        // Obligatorio.
  readonly description: string;                  // Obligatorio.
  readonly source: SourceReference;              // Obligatorio.
  readonly procedures: readonly Procedure[];     // Obligatorio. Mínimo 1 procedimiento.
  readonly steps: readonly Step[];               // Obligatorio. Mínimo 1 paso, ordenados por `order`.
}

// ============================================================================
// 3. Procedure (src/app/core/models/procedure.model.ts)
// ============================================================================
export interface Procedure {
  readonly id: string;                           // Obligatorio. Formato kebab-case (ej. 'p1-proc-servicio-calle').
  readonly order: number;                        // Obligatorio. Entero >= 1.
  readonly title: string;                        // Obligatorio.
  readonly summary: string;                      // Obligatorio.
  readonly stepIds: readonly string[];           // Obligatorio. IDs de Step que componen el procedimiento.
}

// ============================================================================
// 4. Step (src/app/core/models/step.model.ts)
// ============================================================================
export type StepModality = 'EXPLICATIVO' | 'PRACTICO' | 'CONDICIONAL';

export interface Step {
  readonly id: string;                           // Obligatorio. Único en el módulo (ej. 'p1-s04').
  readonly order: number;                        // Obligatorio. Entero consecutivo 1..N.
  readonly procedureId: string;                  // Obligatorio. FK a Procedure.id.
  readonly modality: StepModality;               // Obligatorio. Si es PRACTICO exige clic en hotspot correcto.
  readonly title: string;                        // Obligatorio.
  readonly instruction: string;                  // Obligatorio. Explicación clara para el conductor.
  readonly tips: readonly string[];              // Obligatorio (puede ser []). Consejos adicionales.
  readonly businessRuleIds: readonly string[];   // Obligatorio. Referencias a RN-01..RN-60 (§12).
  readonly source: SourceReference;              // Obligatorio. Documento, página y clasificación DOC/INF/PEN.
  readonly captures: readonly Capture[];         // Obligatorio. Entre 1 y 3 capturas por paso.
  readonly practiceConfig?: {                    // Obligatorio si modality === 'PRACTICO'.
    readonly prompt: string;                     // Instrucción de acción ("Toca el botón naranja de cambiar estado").
    readonly targetHotspotId: string;            // FK a Hotspot.id con correct === true.
    readonly successMessage: string;             // Mensaje al acertar.
    readonly errorMessage: string;               // Mensaje al tocar fuera o en hotspot incorrecto.
    readonly allowSkip: boolean;                 // Siempre true en v1 para no bloquear permanentemente al usuario.
  };
  readonly simulatorScreenId?: SimulationScreenId; // Opcional. Pantalla equivalente en el Simulador H-E2.
}

// ============================================================================
// 5. Capture (src/app/core/models/capture.model.ts)
// ============================================================================
export interface PercentageRect {
  readonly x: number;                            // Obligatorio. Porcentaje [0, 100].
  readonly y: number;                            // Obligatorio. Porcentaje [0, 100].
  readonly w: number;                            // Obligatorio. Porcentaje (0, 100], x + w <= 100.
  readonly h: number;                            // Obligatorio. Porcentaje (0, 100], y + h <= 100.
}

export interface Capture {
  readonly imageId: string;                      // Obligatorio. ID canónico en manifest.json (ej. 'p1-pg04-no-disp-btn').
  readonly src: string;                          // Obligatorio. Ruta pública '/content/parteN/img/<id>.webp'.
  readonly alt: string;                          // Obligatorio. Descripción accesible no vacía.
  readonly caption?: string;                     // Opcional. Pie de imagen cuando hay 2 o 3 capturas lado a lado.
  readonly width: number;                        // Obligatorio. Ancho nativo en px (> 0).
  readonly height: number;                       // Obligatorio. Alto nativo en px (> 0).
  readonly annotationsBaked: boolean;            // Obligatorio. true si el PNG original ya tiene recuadros/flechas rojas.
  readonly source: SourceReference;              // Obligatorio.
  readonly highlights: readonly Highlight[];     // Obligatorio (puede ser []).
  readonly hotspots: readonly Hotspot[];         // Obligatorio (puede ser []).
}

// ============================================================================
// 6. Highlight (src/app/core/models/highlight.model.ts)
// ============================================================================
export type HighlightKind = 'box' | 'pulse' | 'pulse-halo' | 'arrow' | 'label' | 'badge-only';

export interface Highlight {
  readonly id: string;                           // Obligatorio. Único dentro de la captura.
  readonly kind: HighlightKind;                  // Obligatorio. Si annotationsBaked=true usar 'pulse-halo' o 'badge-only'.
  readonly rect: PercentageRect;                 // Obligatorio. Ubicación en % sobre la captura.
  readonly label?: string;                       // Opcional. Etiqueta flotante breve.
  readonly badgeNumber?: 1 | 2 | 3;              // Opcional. Número de secuencia (ej. pasos 1 y 2 en P1·10 y P3·6).
  readonly color?: 'red' | 'green' | 'amber' | 'blue'; // Opcional. Por defecto 'red'.
}

// ============================================================================
// 7. Hotspot (src/app/core/models/hotspot.model.ts)
// ============================================================================
export interface Hotspot {
  readonly id: string;                           // Obligatorio. Único en el paso (ej. 'hs-p1-s03-cambiar-estado').
  readonly rect: PercentageRect;                 // Obligatorio. Zona clicable en %.
  readonly ariaLabel: string;                    // Obligatorio. Etiqueta para lector de pantalla.
  readonly correct: boolean;                     // Obligatorio. true si es el objetivo de la práctica.
  readonly feedbackOnSelect?: string;            // Opcional. Mensaje específico al pulsar este hotspot.
}

// ============================================================================
// 8. Tour / TourConfig (src/app/core/models/tour.model.ts)
// ============================================================================
export type TourScope = 'training-captures' | 'simulator-live';

export interface TourConfig {
  readonly id: string;                           // Obligatorio. Ej. 'tour-parte1' o 'sim-mission-vales'.
  readonly title: string;                        // Obligatorio.
  readonly description: string;                  // Obligatorio.
  readonly scope: TourScope;                     // Obligatorio. Indica si corre sobre capturas o sobre el simulador.
  readonly initialSimulatorScenarioId?: string;  // Obligatorio si scope === 'simulator-live'.
  readonly allowFreeAdvance?: boolean;           // Opcional (`CA-02`). Permite avanzar con Siguiente sin bloquear al conductor.
  readonly steps: readonly TourStep[];           // Obligatorio. Mínimo 1 paso.
}

// ============================================================================
// 9. TourStep (src/app/core/models/tour.model.ts)
// ============================================================================
export type TooltipPlacement = 'auto' | 'top' | 'bottom' | 'left' | 'right';

export interface TourCondition {
  readonly field: string;                        // Ruta en el contexto (ej. 'state.currentStateId' o 'state.voucherDraft.passengers.length').
  readonly operator: 'eq' | 'neq' | 'gt' | 'gte' | 'contains';
  readonly value: string | number | boolean;
  readonly description: string;                  // Descripción legible ("Agrega al menos 2 pasajeros").
}

export interface TourStep {
  readonly id: string;                           // Obligatorio.
  readonly order: number;                        // Obligatorio.
  readonly procedureId?: string;                 // Opcional.
  readonly modality: StepModality;               // Obligatorio: 'EXPLICATIVO' | 'PRACTICO' | 'CONDICIONAL'.
  readonly title: string;                        // Obligatorio.
  readonly body: string;                         // Obligatorio.
  readonly tips: readonly string[];              // Obligatorio.
  readonly target: TourTarget;                   // Obligatorio. Qué elemento resaltar.
  readonly preferredPlacement: TooltipPlacement; // Obligatorio.
  readonly allowSkip: boolean;                   // Obligatorio.
  readonly expectedAction?: {                    // Obligatorio si modality === 'PRACTICO'.
    readonly targetId: string;                   // ID del hotspot o data-tour-id o tipo de SimulationAction.
    readonly actionType?: SimulationActionType;
  };
  readonly condition?: TourCondition;            // Obligatorio si modality === 'CONDICIONAL'.
  readonly successMessage?: string;
  readonly errorMessage?: string;
  readonly source: SourceReference;              // Obligatorio.
}

// ============================================================================
// 10. TourTarget (src/app/core/models/tour.model.ts)
// ============================================================================
export type TourTarget =
  | {
      readonly kind: 'capture-rect';
      readonly captureId: string;                // Coincide con Capture.imageId.
      readonly rect: PercentageRect;             // Coordenadas % a iluminar en el spotlight.
    }
  | {
      readonly kind: 'dom-selector';
      readonly tourId: string;                   // Valor del atributo [data-tour-id="<tourId>"] en el simulador.
      readonly requiredScreenId?: SimulationScreenId;
    }
  | {
      readonly kind: 'stage-center';             // Para pasos introductorios sin un botón específico.
    };

// ============================================================================
// 11. SimulationScreen (src/app/core/models/simulation.model.ts)
// ============================================================================
export type SimulationScreenId =
  | 'escritorio' | 'no-disponible' | 'disponible-espera' | 'disponible-lista'
  | 'servicio-calle' | 'datos-servicio' | 'esperando-cliente' | 'oferta-vale'
  | 'viaje-origen' | 'viaje-destino' | 'servicio-calle-en-curso' | 'info-viaje'
  | 'completar-servicio' | 'form-vale' | 'mensajes' | 'menu-lateral'
  | 'perfil' | 'historial' | 'llegadas' | 'informes' | 'claves'
  | 'normas-conducta' | 'pagos-recargas' | 'cobrar-vales'
  | 'dlg-cambiar-estado' | 'dlg-alerta' | 'dlg-confirmar-finalizar' | 'dlg-recarga-exitosa';

export interface SimulationScreenMeta {
  readonly id: SimulationScreenId;
  readonly title: string;
  readonly isModalOrDrawer: boolean;
  readonly defaultReferenceCaptureId: string;    // FK a Capture.imageId para el botón "Ver captura original del PDF".
  readonly source: SourceReference;
}

// ============================================================================
// 12. SimulationState (src/app/core/models/simulation.model.ts)
// ============================================================================
export type SimulatorStateId =
  | 'S01' | 'S02' | 'S03' | 'S04' | 'S05' | 'S06' | 'S07' | 'S08' | 'S09' | 'S10'
  | 'S11' | 'S12' | 'S13' | 'S14' | 'S15' | 'S16' | 'S17' | 'S18' | 'S19' | 'S20'
  | 'S21' | 'S22' | 'S23' | 'S24' | 'S25' | 'S26' | 'S27' | 'S28' | 'S29' | 'S30' | 'S31';

export type DriverAvailabilityStatus = 'NO_DISPONIBLE' | 'DISPONIBLE' | 'SERVICIO_CALLE';
export type PaymentMethodKind = 'EFECTIVO' | 'YAPE' | 'VALE_CORPORATIVO';
export type SimulatorTheme = 'light' | 'dark';

export interface VoucherDraft {
  readonly companyName: string;                  // '' inicialmente; ej. 'PEPITO PRUEBA TAXITEL'.
  readonly passengers: readonly string[];        // Ej. ['MIGUEL GRAU', 'ALFONSO UGARTE'].
  readonly destinations: readonly string[];      // Ej. ['CRUZE CAYMA', 'CABALLERIAS DE UCHUMAYO', ...].
  readonly additionalNote: string;               // Texto libre de Nota adicional.
  readonly isSavedPreliminary: boolean;          // true tras pulsar 'Guardar preliminar'.
}

export interface SimulationState {
  readonly currentStateId: SimulatorStateId;     // Estado actual S01..S31.
  readonly previousStateId: SimulatorStateId | null; // Para retorno de subpantallas/modales (Mensajes, Menú, Alerta).
  readonly activeScreenId: SimulationScreenId;   // Pantalla base activa.
  readonly activeOverlayId: SimulationScreenId | null; // Modal o drawer superpuesto (S19, S28..S31) o null.
  readonly theme: SimulatorTheme;                // 'light' | 'dark' (conmutable en P3·13).
  readonly driverStatus: DriverAvailabilityStatus;
  readonly driverBalanceSoles: number;           // Ej. 480.75 (P3·2).
  readonly zoneName: string;                     // Ej. 'SEMIRURAL PACHACUTEC'.
  readonly vehiclesInZone: number;               // Ej. 1 (P1·6) o 2 (P3·2).
  readonly selectedOfferId: string | null;       // Oferta seleccionada en disponible-lista.
  readonly quotedPriceSoles: number;             // Precio en negociación en Datos del servicio (ej. 21.50).
  readonly activeTrip: {
    readonly kind: 'CALLE' | 'APP' | 'VALE';
    readonly passengerName: string;              // Ej. 'CRHISTIAN'.
    readonly origin: string;
    readonly destination: string;
    readonly paymentMethod: PaymentMethodKind;
    readonly priceSoles: number;                 // Ej. 6.50 (calle), 20.00 / 16.00 / 9.50 (app).
    readonly isPetFriendly: boolean;
    readonly passengerRatingGiven: number;       // 0..5 estrellas (P4·4, P4·6).
    readonly passengerObservation: string;
  } | null;
  readonly voucherDraft: VoucherDraft;
  readonly rechargeContext: {
    readonly showEmptyState: boolean;            // Conmuta entre vista vacía (P3·10 izq) y con vales (P3·10 der).
    readonly servicesLast7Days: number;          // 9 (vacío) o 50 (con comisión 2%).
    readonly selectedVoucherIds: readonly string[];
    readonly totalSelectedSoles: number;
  };
  readonly filters: {
    readonly historyOnlyVouchers: boolean;       // Switch 'Sólo Vales' en Historial (P3·4).
    readonly historyFromDate: string;            // Ej. '2026-10-13'.
    readonly historyToDate: string;              // Ej. '2026-11-13'.
    readonly airportTab: 'SALIDAS' | 'LLEGADAS'; // Pestañas en Llegadas (P3·5).
    readonly conductCategory: 'OBJETIVO' | 'LEVES' | 'GRAVES' | 'MUY_GRAVES' | 'CONSECUENCIAS';
    readonly conductSearchQuery: string;
    readonly showDeliveryRequests: boolean;      // Switch en Perfil (P3·3).
  };
  readonly operatorMessages: readonly { readonly id: string; readonly text: string; readonly time: string; readonly fromDriver: boolean }[];
  readonly lastNotice: {                         // Banner informativo cuando se ejecuta transición INF/PEN o acción externa simulada.
    readonly classification: KnowledgeClassification;
    readonly message: string;
    readonly sourceRef?: SourceReference;
  } | null;
}

// ============================================================================
// 13. SimulationTransition (src/app/core/models/simulation.model.ts)
// ============================================================================
export interface SimulationTransition {
  readonly id: string;                           // 'TR-01' a 'TR-70'.
  readonly from: SimulatorStateId | readonly SimulatorStateId[];
  readonly event: SimulationActionType;
  readonly conditionDescription?: string;        // Guarda de negocio.
  readonly actionDescription: string;            // Efecto sobre SimulationState.
  readonly to: SimulatorStateId;
  readonly classification: KnowledgeClassification; // 'DOC' | 'INF' | 'PEN'.
  readonly source: SourceReference;
}

// ============================================================================
// 14. SimulationAction (src/app/core/models/simulation.model.ts)
// ============================================================================
export type SimulationActionType =
  | 'OPEN_APP' | 'OPEN_CHANGE_STATE_MODAL' | 'CLOSE_MODAL'
  | 'SELECT_STATE_DISPONIBLE' | 'SELECT_STATE_CALLE' | 'SELECT_STATE_NO_DISPONIBLE'
  | 'TOGGLE_OFFERS_ARRIVAL' | 'SELECT_OFFER' | 'ADJUST_QUOTE_PRICE' | 'SUBMIT_QUOTE'
  | 'CANCEL_QUOTE' | 'SIMULATE_CLIENT_ACCEPT_QUOTE' | 'SIMULATE_CLIENT_REJECT_QUOTE'
  | 'RECEIVE_VOUCHER_OFFER' | 'ACCEPT_VOUCHER_OFFER' | 'REJECT_VOUCHER_OFFER'
  | 'START_STREET_SERVICE' | 'ARRIVE_AT_PICKUP_EN_SITIO' | 'START_TRIP_INICIAR_SERVICIO'
  | 'OPEN_TRIP_INFO' | 'BACK_FROM_SUBSCREEN' | 'CANCEL_ACTIVE_TRIP'
  | 'FINISH_TRIP_FINALIZAR' | 'OPEN_VOUCHER_FORM' | 'SAVE_VOUCHER_PRELIMINARY'
  | 'SET_PASSENGER_RATING' | 'REQUEST_COMPLETE_SERVICE' | 'CONFIRM_FINISH_SERVICE'
  | 'OPEN_OPERATOR_CHAT' | 'SEND_OPERATOR_MESSAGE'
  | 'OPEN_EMERGENCY_MODAL' | 'CONFIRM_SEND_EMERGENCY'
  | 'OPEN_HAMBURGER_MENU' | 'CLOSE_HAMBURGER_MENU'
  | 'NAV_MENU_PERFIL' | 'NAV_MENU_HISTORIAL' | 'NAV_MENU_LLEGADAS'
  | 'NAV_MENU_INFORMES' | 'NAV_INFORMES_CLAVES' | 'NAV_INFORMES_NORMAS'
  | 'NAV_MENU_RECARGAS' | 'NAV_RECARGAS_COBRAR_VALES' | 'NAV_RECARGAS_MOVIMIENTOS'
  | 'TOGGLE_VOUCHER_CHECKBOX' | 'SUBMIT_RECHARGE' | 'ACK_RECHARGE_SUCCESS'
  | 'TOGGLE_NIGHT_MODE' | 'TOGGLE_HISTORY_ONLY_VOUCHERS' | 'SET_HISTORY_DATE_RANGE'
  | 'SET_AIRPORT_TAB' | 'SET_CONDUCT_FILTER' | 'TOGGLE_PROFILE_DELIVERIES'
  | 'TAP_UNDOCUMENTED_OPTION' | 'SIMULATE_EXTERNAL_SHORTCUT';

export interface SimulationAction {
  readonly type: SimulationActionType;
  readonly payload?: Readonly<Record<string, unknown>>;
}

// ============================================================================
// 15. SimulationRulesConfig (src/app/core/models/simulation.model.ts)
// ============================================================================
export interface SimulationRulesConfig {
  readonly appVersionShown: '5.1.1';             // DOC (P3·2).
  readonly currencySymbol: 'S/';                 // DOC (P1·6).
  readonly defaultStreetSuggestedPrice: 6.50;    // DOC (P1·10).
  readonly quoteStepSoles: 0.50;                 // INF (RV-03: P2·5 muestra S/ 20.00 -> S/ 21.50).
  readonly minQuoteSoles: 5.00;                  // INF (límite de seguridad en simulación).
  readonly maxQuoteSoles: 150.00;                // INF.
  readonly waitingTimeSolesPer3Minutes: 1.00;    // DOC (P3·18 / P4·5: "por cada 3 minutos se le paga 1 sol").
  readonly rechargeWindowDays: 7;                // DOC (P3·10, P3·11).
  readonly rechargeUnconfirmedWindowDays: 15;    // DOC (P3·10: "últimos 15 días").
  readonly reducedCommissionThresholdTrips: 50;  // DOC (P3·10, P3·11).
  readonly reducedCommissionPercent: 2;          // DOC (P3·10, P3·11).
  readonly forbiddenVoucherNotePatterns: readonly string[]; // DOC (P4·5: evitar opiniones personales y sugerencias de precios).
}

// ============================================================================
// 16. Progress y contrato ProgressStore (src/app/core/models/progress.model.ts)
// ============================================================================
export interface ModuleProgressRecord {
  readonly moduleId: ModuleId;
  readonly status: 'not-started' | 'in-progress' | 'completed';
  readonly lastStepIndex: number;
  readonly completedStepIds: readonly string[];
  readonly skippedStepIds: readonly string[];
  readonly completedAt?: string;                 // ISO-8601.
  readonly completionCount: number;              // Cuántas veces completó o repitió el módulo.
}

export interface UserProgressState {
  readonly schemaVersion: 1;
  readonly updatedAt: string;                    // ISO-8601.
  readonly preferredTheme: SimulatorTheme;
  readonly modules: Readonly<Record<ModuleId, ModuleProgressRecord>>;
  readonly completedTourIds: readonly string[];
}

export interface ProgressStore {
  load(): UserProgressState;
  save(state: UserProgressState): void;
  reset(): UserProgressState;
}
```

### 10.3 Ejemplo válido de `module.json` (`public/content/parte2/module.json` — extracto)

```json
{
  "id": "parte2",
  "schemaVersion": 2,
  "title": "Realizar un Viaje por Aplicativo",
  "description": "Aprende a recibir servicios en estado Disponible, interpretar las distancias, negociar tu precio y completar el viaje.",
  "source": { "document": "Parte_2_ok.pdf", "page": 1, "classification": "DOC" },
  "procedures": [
    {
      "id": "p2-proc-cotizar",
      "order": 2,
      "title": "Seleccionar servicio y enviar propuesta de precio",
      "summary": "Abrir Datos del servicio, ajustar el monto con menos/más y esperar al cliente.",
      "stepIds": ["p2-s04", "p2-s05"]
    }
  ],
  "steps": [
    {
      "id": "p2-s04",
      "order": 4,
      "procedureId": "p2-proc-cotizar",
      "modality": "PRACTICO",
      "title": "Datos del servicio y negociación del precio",
      "instruction": "Al seleccionar un servicio de la lista entras a 'Datos del servicio'. Aquí puedes ajustar tu precio con los botones 'menos' (−) y 'más' (+) y luego tocar ACEPTAR para enviar tu propuesta al cliente.",
      "tips": [
        "Observa en el mapa la posición del cliente (marcador verde, a 10 mtrs.) y el destino.",
        "La distancia superior de la tarjeta indica cuántos metros o kilómetros te separan del cliente."
      ],
      "businessRuleIds": ["RN-06", "RN-07", "RN-10"],
      "source": { "document": "Parte_2_ok.pdf", "page": 5, "classification": "DOC" },
      "captures": [
        {
          "imageId": "p2-pg05-oferta-card",
          "src": "/content/parte2/img/p2-pg05-oferta-card.webp",
          "alt": "Lista de servicios en SEMIRURAL PACHACUTEC con oferta hacia Aeropuerto de Arequipa por S/ 20.00",
          "caption": "1. Selecciona la tarjeta del servicio",
          "width": 281,
          "height": 540,
          "annotationsBaked": false,
          "source": { "document": "Parte_2_ok.pdf", "page": 5, "classification": "DOC" },
          "highlights": [
            { "id": "hl-p2-s04-card", "kind": "box", "rect": { "x": 4, "y": 10, "w": 92, "h": 34 }, "label": "Tocar servicio" }
          ],
          "hotspots": []
        },
        {
          "imageId": "p2-pg05-datos-servicio",
          "src": "/content/parte2/img/p2-pg05-datos-servicio.webp",
          "alt": "Pantalla Datos del servicio con botones menos y más, precio S/ 21.50 y botón verde ACEPTAR",
          "caption": "2. Negocia con − / + y toca ACEPTAR",
          "width": 277,
          "height": 536,
          "annotationsBaked": false,
          "source": { "document": "Parte_2_ok.pdf", "page": 5, "classification": "DOC" },
          "highlights": [
            { "id": "hl-p2-s04-menos-mas", "kind": "box", "rect": { "x": 6, "y": 79, "w": 88, "h": 9 }, "label": "Negociar con − y +", "color": "amber" },
            { "id": "hl-p2-s04-aceptar", "kind": "pulse", "rect": { "x": 0, "y": 90, "w": 100, "h": 10 }, "label": "Enviar precio", "color": "green" }
          ],
          "hotspots": [
            { "id": "hs-p2-s04-aceptar", "rect": { "x": 0, "y": 90, "w": 100, "h": 10 }, "ariaLabel": "Botón ACEPTAR para enviar propuesta de precio", "correct": true }
          ]
        }
      ],
      "practiceConfig": {
        "prompt": "Toca el botón verde ACEPTAR en la pantalla 'Datos del servicio' para enviar tu propuesta de precio.",
        "targetHotspotId": "hs-p2-s04-aceptar",
        "successMessage": "¡Correcto! Has enviado tu cotización y ahora esperarás la respuesta del cliente.",
        "errorMessage": "Toca el botón verde 'ACEPTAR' ubicado en la parte inferior de la segunda captura.",
        "allowSkip": true
      },
      "simulatorScreenId": "datos-servicio"
    }
  ]
}
```

---

## 11. Estructura Final de Carpetas del Proyecto

Cada carpeta tiene una responsabilidad única y ningún archivo sobrante:

```text
APLICATIVO/
├── docs/
│   ├── ARQUITECTURA_BASE.md                 ← Fuente de verdad arquitectónica (este documento, v2.1)
│   ├── PROGRESO.md                          ← Estado real sincronizado del proyecto
│   └── historial/
│       └── ARQUITECTURA_BASE_v1.1.md        ← Respaldo íntegro e inalterado de la v1.1
├── content-source/                          ← FUENTES PRIVADAS (NO se sirven en producción)
│   ├── pdf/                                 ← Copia local de los 4 PDF originales (sujeto a DA-08)
│   ├── manifest.json                        ← Manifiesto maestro SHA-256 de las 60 imágenes únicas y recortes
│   ├── review/
│   │   └── index.html                       ← Hoja de auditoría visual (render PDF vs. captura extraída)
│   ├── parte1/masters/                      ← Maestras PNG sin pérdida de PARTE 1
│   ├── parte2/masters/                      ← Maestras PNG sin pérdida de PARTE 2
│   ├── parte3/masters/                      ← Maestras PNG sin pérdida y recortes de PARTE 3
│   └── parte4/masters/                      ← Maestras PNG sin pérdida de PARTE 4
├── tools/
│   └── pdf-extract/                         ← Herramientas offline Node.js (aisladas del bundle Angular)
│       ├── package.json                     ← Dependencias exclusivas de build local: mupdf y sharp
│       ├── extract.mjs                      ← Extrae objetos PNG, compone P3·10 y recorta P3·2..5 -> masters/ + manifest.json
│       ├── optimize.mjs                     ← Convierte masters/ a WebP optimizados en public/content/
│       ├── verify.mjs                       ← Verifica hashes SHA-256 de los 4 PDF, maestras y salidas WebP
│       └── validate-content.mjs             ← Valida esquemas JSON, referencias de imagen, rangos rect [0..100] y reglas
├── public/                                  ← ACTIVOS PÚBLICOS ESTÁTICOS (copiados a dist/)
│   ├── favicon.ico
│   ├── robots.txt                           ← Configurado con 'Disallow: /' (anti-indexación complementaria DA-03)
│   └── content/
│       ├── modules.json                     ← Índice de los 4 módulos de capacitación (19 procedimientos, 41 pasos)
│       ├── parte1/
│       │   ├── module.json                  ← 6 procedimientos, 12 pasos de PARTE 1
│       │   └── img/                         ← Capturas WebP de PARTE 1
│       ├── parte2/
│       │   ├── module.json                  ← 5 procedimientos, 11 pasos de PARTE 2
│       │   └── img/                         ← Capturas WebP de PARTE 2
│       ├── parte3/
│       │   ├── module.json                  ← 5 procedimientos, 12 pasos de PARTE 3 (Menú Hamburguesa)
│       │   └── img/                         ← Capturas WebP de PARTE 3
│       ├── parte4/
│       │   ├── module.json                  ← 3 procedimientos, 6 pasos de PARTE 4 (Vales Corporativos)
│       │   └── img/                         ← Capturas WebP de PARTE 4
│       ├── tours/
│       │   └── simulator-tours.json         ← 4 misiones guiadas (Interactive Product Tours) sobre el simulador
│       └── simulation/
│           └── seed-data.json               ← Ofertas de viaje, vuelos AQP, claves, zonas, normas y vales iniciales
├── src/
│   ├── index.html                           ← Incluye <meta name="robots" content="noindex, nofollow">
│   ├── main.ts
│   ├── styles.scss
│   ├── styles/
│   │   ├── _tokens.scss                     ← Variables CSS de la app web y temas light/dark del simulador (§8.4)
│   │   └── _mixins.scss                     ← Mixins responsive (mobile, tablet, desktop) y accesibilidad
│   └── app/
│       ├── app.config.ts                    ← provideZonelessChangeDetection(), provideRouter(), provideHttpClient()
│       ├── app.routes.ts                    ← Rutas lazy-loaded: /, /modulos, /capacitacion/:moduleId/paso/:stepIndex, /exploracion
│       ├── app.component.ts
│       ├── core/
│       │   ├── models/                      ← Los 16 contratos TypeScript de §10.2
│       │   │   ├── source-reference.model.ts
│       │   │   ├── module.model.ts
│       │   │   ├── procedure.model.ts
│       │   │   ├── step.model.ts
│       │   │   ├── capture.model.ts
│       │   │   ├── highlight.model.ts
│       │   │   ├── hotspot.model.ts
│       │   │   ├── tour.model.ts
│       │   │   ├── simulation.model.ts
│       │   │   └── progress.model.ts
│       │   └── services/
│       │       ├── content.service.ts       ← Carga y caché en memoria de JSON estáticos
│       │       └── progress.service.ts      ← Token PROGRESS_STORE + LocalStorageProgressStore
│       ├── engine/                          ← Motor visual compartido de capturas y marco móvil
│       │   ├── phone-frame/
│       │   ├── screen-capture/
│       │   ├── highlight-overlay/
│       │   └── hotspot-layer/
│       ├── tour/                            ← Motor reutilizable Interactive Product Tour (§9.4)
│       │   ├── tour-engine.service.ts
│       │   ├── tour-target-resolver.service.ts
│       │   ├── tour-action-handler.service.ts
│       │   ├── tour-overlay/
│       │   ├── tour-tooltip/
│       │   └── tour-progress/
│       ├── layout/
│       │   └── shell/                       ← Header global, navegación entre modos y pie con estado de progreso
│       └── features/
│           ├── home/                        ← Portada con acceso rápido a Capacitación y Exploración
│           ├── module-list/                 ← Catálogo de los 4 módulos y 4 misiones del simulador
│           ├── training/                    ← Modo Capacitación sobre capturas originales (§9.2)
│           │   ├── training-player/
│           │   ├── capture-stage/
│           │   └── procedure-index/
│           └── exploration/                 ← Modo Exploración y Simulador H-E2 (§9.3)
│               ├── explorer-shell/
│               ├── screen-renderer/
│               ├── services/
│               │   ├── simulation-engine.service.ts
│               │   ├── state-machine.ts     ← Máquina de estados pura (31 estados / 70 transiciones)
│               │   ├── transitions.catalog.ts
│               │   └── simulation-rules.ts
│               ├── screens/                 ← Los 15 componentes de pantallas y menú lateral de §9.3
│               └── dialogs/                 ← Los 4 diálogos modales + UnconfirmedBehaviorBannerComponent
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.spec.json
├── wrangler.jsonc                           ← Configuración de despliegue estático para Cloudflare (§15.3)
├── .gitignore
└── README.md
```

---

## 12. Catálogo Consolidado de Reglas de Negocio y Vacíos de Validación

### 12.1 Catálogo maestro de 60 reglas de negocio (`RN-01` a `RN-60`)

Todas las reglas extraídas de las 51 páginas conservan su clasificación estricta (`DOC`, `INF`, `PEN`) y su página de evidencia:

#### A. Estados operativos, apertura y barra inferior (`RN-01` a `RN-05`)

| ID | Regla de negocio / comportamiento operativo | Clasif. | Evidencia |
|---|---|---|---|
| **RN-01** | Se ingresa al aplicativo tocando el ícono **`Conductor`** en el teléfono; en el flujo mostrado, la primera pantalla que aparece es **`NO DISPONIBLE`** (fondo rojo con cara dormida). *(Que sea siempre el estado inicial aún si cerró sesión en otro estado es `PEN`, ver `RV-09`).* | **DOC** | `P1·2`, `P1·3` |
| **RN-02** | El estado **`NO DISPONIBLE`** se utiliza cuando el conductor no desea recibir servicios (ejemplos explícitos: hora de almuerzo 2 pm o dormir 8 pm). | **DOC** | `P1·3` |
| **RN-03** | El botón circular naranja central (`⇄`) de la barra inferior abre el diálogo **`Cambiar estado:`**. La opción **`Disponible`** (ícono verde de enchufe) sirve para recibir servicios a través del aplicativo. | **DOC** | `P1·4`, `P1·5`, `P2·2` |
| **RN-04** | La opción **`Servicio de Calle`** (ícono azul de pasajero levantando la mano) en el diálogo `Cambiar estado:` sirve para registrar servicios tomados directamente en la vía pública. | **DOC** | `P1·4`, `P1·5`, `P1·7`, `P1·8` |
| **RN-05** | La barra inferior de tres botones (`💬` chat, `⇄` cambiar estado, `⚠` emergencia) permanece fija en las pantallas de estado (`NO DISPONIBLE`, `Disponible` con o sin lista y `SERVICIO DE CALLE`). | **DOC** | `P1·3`, `P1·6`, `P1·8`, `P3·2` |

#### B. Recepción de viajes por aplicativo, distancias y cotización (`RN-06` a `RN-11`)

| ID | Regla de negocio / comportamiento operativo | Clasif. | Evidencia |
|---|---|---|---|
| **RN-06** | En estado **`Disponible`**, cuando no hay solicitudes se muestra `"En espera de solicitudes de taxi"` (`P3·2`) y cuando llegan servicios se listan en tarjetas seleccionables (`P1·6`, `P2·3`). | **DOC** | `P1·6`, `P2·3`, `P3·2` |
| **RN-07** | Al seleccionar una tarjeta de la lista de viajes, la app navega a **`Datos del servicio`**, donde el conductor puede negociar el precio con los botones **`−`** (menos) y **`+`** (más) y pulsar **`ACEPTAR`** para enviar su propuesta de precio al cliente. | **DOC** | `P2·5` |
| **RN-08** | Tras pulsar `ACEPTAR` en `Datos del servicio`, la app muestra la pantalla de mapa con el mensaje **`"Esperando respuesta del cliente..."`**, una barra de progreso, el contador **`"Conductores en cotización"`** y un botón rojo **`Cancelar`**. | **DOC** | `P2·6` |
| **RN-09** | El número junto a `"Conductores en cotización"` (`1` en la captura) indica cuántos conductores están ofertando por ese servicio; el botón rojo `Cancelar` anula la cotización y devuelve al conductor a la vista de disponible. | **INF** | `P2·6` (`RV-02`) |
| **RN-10** | **Regla de las dos distancias en cada tarjeta de servicio (`PUNTO IMPORTANTE`):** (1) el valor superior (ej. `0 mtrs.`, `30 mtrs.`, `1.73 Kms.`) junto al origen (punto verde ●) es la **distancia desde donde se encuentra la unidad hasta donde está el cliente**; (2) el valor inferior (ej. `7.3 Kms.`, `7.4 Kms.`) junto al destino (cuadro rojo ■) es la **distancia desde el punto de recojo del cliente hasta el punto de destino**. | **DOC** | `P2·4`, `P3·20` |
| **RN-11** | Cada tarjeta de oferta muestra: antigüedad (`"Hace unos segundos"`, `"Hace 5 minutos"`), dirección de origen y referencia de zona entre corchetes (`[SEMIRURAL PACHACUTEC]`), dirección de destino y referencia (`[AEROPUERTO]`), ambas distancias, calificación del pasajero (`★ 4.90`, `★ 4.99`), precio en soles (`S/ 18.00`, `S/ 20.00`) y, cuando aplica, el logo circular morado de **Yape**. | **DOC** | `P1·6`, `P2·3–5` |

#### C. Ejecución del viaje, llegada, inicio, finalización y seguridad (`RN-12` a `RN-29`)

| ID | Regla de negocio / comportamiento operativo | Clasif. | Evidencia |
|---|---|---|---|
| **RN-12** | Cuando el cliente acepta la propuesta (o el conductor acepta un vale), aparece la pantalla **`Origen:`**; al llegar físicamente al punto de recojo del cliente, el conductor debe presionar el botón azul **`EN SITIO`**. | **DOC** | `P2·7`, `P3·15`, `P4·2` |
| **RN-13** | Tras presionar `EN SITIO`, el botón principal cambia a verde **`INICIAR SERVICIO`**; el conductor debe presionarlo únicamente cuando el **diamante (cliente)** ya esté dentro de la unidad y le indique *"Vamos a nuestro destino"*. | **DOC** | `P2·11` |
| **RN-14** | Una vez iniciado el servicio, la pantalla pasa a **`Destino:`** (o `Servicio` en curso para calle); al llegar al destino objetivo, el conductor debe presionar el botón rojo **`FINALIZAR`**. | **DOC** | `P1·9`, `P2·12`, `P3·16`, `P4·3` |
| **RN-15** | Al presionar `FINALIZAR` en un servicio en efectivo/calle, la app muestra una tarjeta verde con el **precio sugerido** (ej. `EFECTIVO S/ 6.50`, enlace `"Ver detalles >"`) y el botón rojo **`COMPLETAR SERVICIO`**. | **DOC** | `P1·10` |
| **RN-16** | Al presionar `COMPLETAR SERVICIO`, aparece el diálogo de confirmación **`"¿Seguro desea finalizar este servicio?"`** con las opciones **`Cancelar`** y **`Sí, finalizar`**. | **DOC / INF** | `P1·13` |
| **RN-17** | Tras confirmar con `Sí, finalizar` (o al completar un servicio con `COMPLETAR SERVICIO`), el servicio queda cerrado. *(La pantalla exacta a la que regresa la app —`Disponible` o `NO DISPONIBLE`— no se muestra en ningún PDF: es `PEN`, `RV-01`).* | **PEN** | `P1·13`, `P2·12`, `P4·6` (`RV-01`) |
| **RN-18** | Tanto el botón **`⚠`** de la barra inferior como el botón **`A50`** de la barra de servicio activo abren el pop-up **`"¿Deseas enviar alerta de emergencia?"`** (`Cancelar` / `Enviar`), destinado a situaciones de peligro o solicitud de apoyo. | **DOC** | `P1·12`, `P2·8` |
| **RN-19** | En el pop-up de emergencia, `Enviar` transmite la alerta a la central y `Cancelar` cierra el diálogo sin enviarla. | **DOC / INF** | `P1·12`, `P2·8` |
| **RN-20** | Tanto el botón **`💬`** de la barra inferior como el botón **`Chat Base`** de la barra de servicio activo abren la pantalla **`← Mensajes`** para chatear con la operadora (`Ángel`) y leer avisos operativos. | **DOC** | `P1·11`, `P2·9` |
| **RN-21** | El botón **`Información`** (ícono `ⓘ`) de la barra de servicio activo abre la pantalla **`← Información del viaje`**, donde se encuentra el botón rojo **`Cancelar viaje ✕`** para anular el servicio asignado. | **DOC** | `P2·10` |
| **RN-22** | En **Servicio de Calle**, cuando una persona levanta la mano en la calle y consulta tarifa hacia un destino (ej. al óvalo del Avelino), el conductor acuerda verbalmente el precio con el pasajero (ej. S/ 12) y presiona **`Iniciar servicio`** en la pantalla azul. | **DOC** | `P1·8` |
| **RN-23** | La relación entre el precio acordado verbalmente en calle (`S/ 12` en `P1·8`) y el precio sugerido en pantalla al finalizar (`S/ 6.50` en `P1·10`), así como si dicho monto se puede editar en `"Ver detalles >"`, no está explicada en el PDF. | **PEN** | `P1·8`, `P1·10` (`RV-05`) |
| **RN-24** | La app maneja tres métodos de pago documentados en las pantallas de servicio: **`EFECTIVO`**, **`YAPE`** y **`VALE CORPORATIVO`**, todos expresados en **Soles (`S/`)**. | **DOC** | `P1·9–10`, `P2·7, 11, 12`, `P4·2–4` |
| **RN-25** | Un servicio de aplicativo puede incluir la etiqueta especial **`🐾 SERVICIO PET FRIENDLY`** debajo de la dirección de origen. | **DOC (visual)** | `P2·7–10` |
| **RN-26** | Las pantallas `Origen:` y `Destino:` incluyen en la esquina superior derecha accesos directos a **Waze** y **Google Maps** para navegar hacia el punto. | **INF (visual)** | `P2·7–12`, `P4·2–3` |
| **RN-27** | La ficha del cliente en servicio activo y en `Información del viaje` incluye un botón de **teléfono (`📞`)** para llamar al pasajero (`CRHISTIAN`). | **INF (visual)** | `P2·7–12` |
| **RN-28** | Los mensajes mostrados en `← Mensajes` (`"NAVE PARA PRODISE, EVITAMIENTO"`, `"MALL PLAZA (SATURNO) ESTA COMPLETAMENTE LB, FULL SERVICIOS, APOYEMOS AL MALL"`) son comunicados generales de despacho enviados por la operadora. | **INF** | `P1·11`, `P2·9` |
| **RN-29** | El encabezado verde de `Disponible` muestra el nombre de la **zona operativa actual** (`SEMIRURAL PACHACUTEC`) y el número de **vehículos conectados en esa zona** (`1 Vehículo` en `P1·6`, `2 Vehículos` en `P3·2`). | **INF** | `P1·6`, `P3·2` |

#### D. Menú hamburguesa, Perfil, Historial, Llegadas, Informes y Modo Nocturno (`RN-30` a `RN-49`)

| ID | Regla de negocio / comportamiento operativo | Clasif. | Evidencia |
|---|---|---|---|
| **RN-30** | Tocar el botón hamburguesa (`☰`) despliega el menú lateral que muestra: nombre del conductor (`JORGEE YUCRAA CALL`), código de unidad (`X13`), estado actual (`DISPONIBLE` en verde o `NO DISPONIBLE` en rojo), calificación (`★ 4.97`), **`SALDO ACTUAL: S/ 480.75`**, las 8 opciones de navegación, **`CERRAR SESIÓN`** y **`Versión 5.1.1`**. | **DOC** | `P3·2` |
| **RN-31** | La opción **`Perfil`** muestra los datos del conductor y su vehículo (`TOYOTA PRIUS - BLANCO`, placa `1DD-EDD`, `Unidad: X13`), puntaje de **`Evaluación`** (`15`, con fecha de última actualización), **`Calificación`** promedio (`4.97` sobre `140 calificaciones - 267 viajes` y gráfico de barras de 5 a 1 estrellas) y **`F. Vencimiento seguro`** (`12 febrero 2026` resaltado en rojo). | **DOC** | `P3·3` |
| **RN-32** | En `Perfil` existe el enlace `"Ver calificaciones y reseñas >"` y el interruptor **`"Visualizar solicitudes de envíos"`** (activo en verde). | **DOC (visual) / INF** | `P3·3` |
| **RN-33** | La opción **`Historial`** muestra los viajes realizados por el conductor (con fecha/hora, pasajero, origen, destino y etiquetas como `Cancelado` en rojo o `VALE PAGADO` en verde); al tocar los campos **`Desde`** o **`Hasta`** se despliega un **calendario**, y el interruptor **`"Sólo Vales"`** filtra la lista para mostrar únicamente servicios de vale corporativo. | **DOC** | `P3·4` |
| **RN-34** | La opción **`Llegadas`** muestra el **"Panel de llegadas en vivo"** del **Aeropuerto Internacional de Arequipa Rodríguez Ballón (AQP)** con todas las llegadas de aviones en tiempo real, pestañas `Salidas` y `Llegadas`, hora local, filtro de fecha y hora, botón `"↑ Vuelos anteriores"` y detalle de cada vuelo (hora programada/estimada, origen `LIM`, código de vuelo `LA2043`/`LP2043` y aerolínea). | **DOC** | `P3·5` |
| **RN-35** | La opción **`Informes`** abre un submenú con dos secciones: **`1- Claves`** y **`2- Normas de Conducta`**. | **DOC** | `P3·6` |
| **RN-36** | La sección **`Claves`** dentro de `Informes` presenta dos tablas oficiales: la tabla **`CLAVES`** (11 códigos operativos, entre ellos `OFICINA = CIELO 1`, `ANGEL = OPERADORA`, `T.U. = UBICACION DE LA UNIDAD`, `DIAMANTE = CLIENTE`, `ITO. = RECESO`, `O.P. = OPERATIVO POLICIAL`, `N.G. = PRECIO NEGOCIABLE`, `P.C. = PRECIO PACTADO`, `TURBO = RAPIDO`, `POR LINEA = CUANDO TIENE LLAMADA`, `LINEA BAJA = OPERADORA OCUPADA`) y la tabla **`Zonas de Trabajo`** (`ZONA 1 CERCADO` a `ZONA 11 CIUDAD BLANCA / ISRAEL`). *(El texto lateral de `P3·7` menciona además `CIELO 3 = OFICINA 3`, `A1 = UNIDAD CON SERVICIO`, `A2 = UNIDAD SIN SERVICIO`, `OQ = OCUPADO`, `LB = LIBRE`, `PUNTO PARAISO = PLANTA DE RICO POLLO`; ver discrepancia `C1` y `RV-08`).* | **DOC** | `P3·7` |
| **RN-37** | La sección **`Normas de Conducta`** muestra el **`MANUAL DE CONDUCTA — Normas de Conducta para Conductores de Taxitel (2026–2027)`** con un buscador por palabra clave (`"ej. uniforme, celular"`) y 5 categorías: **`Objetivo`**, **`Leves (12)`**, **`Graves (28)`**, **`Muy Graves (17)`** y **`Consecuencias y Final`**. *(El texto interno de cada falta no se despliega en el PDF: es `PEN`, `RV-10`).* | **DOC** | `P3·8` |
| **RN-38** | La opción **`Recargas`** del menú lateral abre la pantalla **`✕ Pagos y recargas`**, que contiene dos opciones: **`1. + Recargas`** y **`2. Mis movimientos`**. | **DOC** | `P3·9` |
| **RN-39** | Seleccionar **`1. Recargas`** en `Pagos y recargas` abre la pantalla **`← Cobrar vales`**, que muestra el **`Total vales confirmados`** disponible para recargar, el contador **`Servicios en los últimos 7 días`** y la lista de vales confirmados para seleccionarlos mediante casillas de verificación y hacer una recarga. | **DOC** | `P3·10` |
| **RN-40** | **Regla de la ventana móvil de 7 días:** el contador de `"Servicios en los últimos 7 días"` mide exactamente los 7 días calendario hacia atrás **hasta el día y la hora exacta en que el conductor abre la app** (ejemplo documentado: si abre el jueves 12 de noviembre de 2026 a las 11:00 am, lee desde el jueves 5 de noviembre de 2026 a las 11:00 am; si entra el viernes 13 a las 7:00 am, lee desde el viernes 6 a las 7:00 am). | **DOC** | `P3·11` |
| **RN-41** | **Regla de reducción de comisión al 2 % por superar 50 viajes:** cuando el contador de servicios en la ventana móvil de 7 días supera los **50 viajes** (en la captura de `P3·10–11` el valor `50` ya muestra en verde **`"Comision 2%"`**), baja el porcentaje de comisión aplicable al cobro de vales. *(El porcentaje normal cuando tiene ≤ 50 viajes y si la frontera exacta es `≥ 50` o `> 50` quedan registrados en `RV-07`).* | **DOC** | `P3·10`, `P3·11` (`RV-07`) |
| **RN-42** | Al marcar uno o más vales en `Cobrar vales` se actualiza **`Total seleccionado`** (ej. `S/ 54.00`) y al presionar el botón verde **`RECARGAR`** aparece el diálogo **`"RECARGA EXITOSA"`** (`ACEPTAR`), viéndose reflejado el abono en el **`SALDO ACTUAL`** del menú lateral. *(La fórmula exacta de descuento de la comisión del 2 % sobre el monto recargado es `PEN`, `RV-06`).* | **DOC** | `P3·10`, `P3·12` (`RV-06`) |
| **RN-43** | Cuando el conductor no tiene vales confirmados en los últimos **15 días**, `Cobrar vales` muestra `"Total vales confirmados S/ 0.00"`, el aviso **`"No tienes vales confirmados en los últimos 15 días."`**, `"Total seleccionado S/ 0.00"` y el botón `RECARGAR` inactivo. | **DOC (visual)** | `P3·10` (captura izquierda) |
| **RN-44** | Cada fila de la tabla `DETALLE | MONTO (S/)` en `Cobrar vales` muestra una casilla de selección, fecha y hora del servicio (`27/08/2026 - 11:23 AM`), nombre de la empresa cliente (`KOMATSU MITSUI`), origen (`Semirural Pachacutec`), destino (`Adepa`) y monto en soles (`S/ 54.00`, `S/ 63.00`, `S/ 72.00`). | **DOC (visual)** | `P3·10`, `P3·11` |
| **RN-45** | La séptima opción del menú lateral permite conmutar entre **`"Desactivar Modo Nocturno"`** (cuando la app está en tema oscuro, pasándola a **modo claro**) y **`"Activar Modo Nocturno"`** (cuando está en modo claro). | **DOC** | `P3·13` |
| **RN-46** | Las opciones **`Comentarios`**, **`Información importante`**, **`CERRAR SESIÓN`** (del menú lateral) y **`2. Mis movimientos`** (de `Pagos y recargas`) son visibles en las capturas pero sus pantallas de destino no se muestran en ninguno de los 4 PDF. | **PEN** | `P3·2`, `P3·9` (`RV-10`) |
| **RN-47** | La fecha **`F. Vencimiento seguro: 12 febrero 2026`** aparece en color rojo en `Perfil` como alerta visual de vencimiento de póliza/SOAT. | **INF (visual)** | `P3·3` |
| **RN-48** | El botón superior izquierdo (`←` o `✕`) en todas las pantallas del menú lateral (`Perfil`, `Historial`, `Llegadas`, `Informes`, `Claves`, `Normas de Conducta`, `Pagos y recargas`, `Cobrar vales`) regresa al nivel anterior o al menú lateral. | **INF (visual)** | `P3·3–10` |
| **RN-49** | En `Cobrar vales`, la casilla superior izquierda junto al encabezado `DETALLE` permite seleccionar o deseleccionar todos los vales listados. | **INF (visual)** | `P3·10` |

#### E. Vales corporativos (`RN-50` a `RN-60`)

| ID | Regla de negocio / comportamiento operativo | Clasif. | Evidencia |
|---|---|---|---|
| **RN-50** | Los servicios de **Vale Corporativo** se distinguen porque son de empresa y presentan una oferta con **panel inferior amarillo y logo amarillo de vale**. Si el conductor **toca en la zona amarilla**, **acepta** el servicio y pasa a la pantalla `Origen:` con etiqueta `VALE CORPORATIVO` y botón `EN SITIO`. | **DOC** | `P3·15`, `P4·2` |
| **RN-51** | Si ante una oferta de vale corporativo el conductor presiona el botón rojo superior **`Rechazar`**, **se anula el servicio y la aplicación lo envía directamente al estado `NO DISPONIBLE`**. | **DOC** | `P3·15`, `P4·2` |
| **RN-52** | Una vez aceptado el vale corporativo, la ejecución del viaje sigue la misma secuencia de etapas en pantalla oscura: **`EN SITIO`** → **`INICIAR SERVICIO`** → **`FINALIZAR`**, conservando siempre visible el ícono amarillo **`VALE CORPORATIVO`**. | **DOC** | `P3·15–16`, `P4·2–3` |
| **RN-53** | Al presionar `FINALIZAR` en un servicio de vale corporativo, la app muestra la pantalla de cierre de vale que contiene: sección **`"Califica a <Pasajero>"`** con **5 estrellas** y campo `"Puedes escribir una observación"`, tarjeta **`VISTA PREVIA`** con estado **`"⚠ Por confirmar"`**, aviso **`"⚠ Falta seleccionar la empresa para completar el vale."`**, botón azul **`Completar Vale`** y botón rojo `COMPLETAR SERVICIO`. | **DOC** | `P3·17`, `P4·4` |
| **RN-54** | Mientras no se haya completado el formulario del vale (estado `"⚠ Por confirmar"` / `"Falta seleccionar la empresa"`), el conductor debe pulsar primero **`Completar Vale`** antes de poder cerrar definitivamente el servicio con `COMPLETAR SERVICIO`. | **DOC / INF** | `P3·17`, `P4·4`, `P4·6` (`RV-11`) |
| **RN-55** | Al tocar `Completar Vale` (o `Editar Vale`) se abre el formulario **`← Vales digitales Taxitel`**, compuesto por: (1) selector desplegable **`Empresa`** (ej. `PEPITO PRUEBA TAXITEL`), (2) lista dinámica **`Nombres de pasajeros`** con botón `+` para añadir y botón rojo `✕` para quitar filas, (3) lista dinámica **`Destinos`** con `+` y `✕`, (4) campo **`Nota adicional`** y (5) botón rojo **`Guardar preliminar`**. | **DOC** | `P3·18`, `P4·5` |
| **RN-56** | **Reglas de llenado de nombres, destinos y prohibiciones del vale:** en `Nombres de pasajeros` y en `Destinos` siempre se debe registrar **cada pasajero y cada destino separado en su propio espacio/fila**; está explícitamente indicado **evitar opiniones personales** y **evitar sugerencias de precios**. | **DOC** | `P3·18`, `P4·5` |
| **RN-57** | **Reglas de negocio del campo `Nota adicional` en vales corporativos:** allí se debe registrar: (a) **tiempo de espera** que demoró el pasajero (**porque por cada 3 minutos de espera se le paga 1 sol al conductor**; ej. `- TIEMPO ESPERA 10 MINUTOS`), (b) **si llevó carga** (ej. `- CARGA: CAJAS PAQUETES DE GASEOSAS`), (c) **si hizo mensajería** (cuando el conductor debe bajar del vehículo y dejar un sobre manila en una mesa de partes, ej. municipalidad de Yanahuara) y (d) **si pagó peaje, playa de estacionamiento o ingreso al aeropuerto** (escribir `peaje`, `playa` o `aeropuerto`). | **DOC** | `P3·18`, `P4·5` |
| **RN-58** | Al pulsar **`Guardar preliminar`** en `Vales digitales Taxitel`, la aplicación guarda los datos del vale y regresa a la pantalla de cierre, donde la tarjeta `VALE CORPORATIVO` muestra ahora el nombre de la empresa (`PEPITO PRUEBA TAXITEL`), una insignia verde con código/número (`04`), los avatares e iniciales de los pasajeros (`MG`, `AU` — `2 pasajeros`), el conteo de destinos (`4 destinos`), el texto de `NOTA ADICIONAL` y el botón azul cambia a **`Editar Vale`**. | **DOC** | `P3·18–19`, `P4·5–6` |
| **RN-59** | Para finalizar un servicio de vale corporativo, el conductor debe **revisar que los datos del vale estén correctos**, **haber puntuado al pasajero** (estrellas amarillas) y presionar el botón rojo **`COMPLETAR SERVICIO`**. | **DOC** | `P3·19`, `P4·6` |
| **RN-60** | Si en la revisión previa al cierre el conductor detecta un dato por corregir, el botón azul **`Editar Vale`** reabre el formulario `Vales digitales Taxitel` conservando los datos previamente cargados. | **DOC / INF** | `P3·17–19`, `P4·4–6` |

### 12.2 Catálogo de los 11 vacíos de validación (`RV-01` a `RV-11`) y su comportamiento seguro en el Simulador

Ninguno de estos 11 puntos se inventa como regla de Taxitel. El simulador aplica un **comportamiento seguro por defecto** y muestra en `UnconfirmedBehaviorBannerComponent` la etiqueta `PEN` o `INF`:

| ID | Vacío de información en los 4 PDF | Reglas / Transiciones afectadas | Comportamiento seguro implementado en el Simulador H-E2 |
|---|---|---|---|
| **RV-01** | ¿A qué pantalla regresa exactamente la app tras confirmar `Sí, finalizar` (`P1·13`) o tras `COMPLETAR SERVICIO` en viaje de app/vale (`P2·12`, `P4·6`)? | `RN-17`, `TR-12`, `TR-26`, `TR-42` | Regresa al estado operativo base desde el que inició el servicio (`S04` `disponible-lista` para viajes de app/vale; `S05` `servicio-calle` para servicio de calle) y muestra en el banner un botón rápido para conmutar a `S02` `NO DISPONIBLE`, indicando `PEN`. |
| **RV-02** | ¿Qué ocurre en `Esperando respuesta del cliente...` (`P2·6`) si el cliente rechaza la cotización o vence el tiempo, y a dónde lleva el botón rojo `Cancelar`? | `RN-08`, `RN-09`, `TR-17`, `TR-18`, `TR-19` | En `S07` el panel del simulador ofrece dos botones de escenario: **"Simular: Cliente acepta cotización"** (`TR-18` → `S09`, `DOC`) y **"Simular: Cliente rechaza / Tiempo agotado"** (`TR-19` → `S04`, `PEN`). El botón `Cancelar` vuelve a `S04` (`TR-17`, `INF`). |
| **RV-03** | ¿Cuál es el incremento en soles de cada pulsación de `−` y `+` en `Datos del servicio` (`P2·5`, donde la tarjeta muestra `S/ 20.00` y el cotizador `S/ 21.50`)? | `RN-07`, `TR-15` | Se configura en `SimulationRulesConfig.quoteStepSoles = 0.50` (3 pulsaciones de `+` desde `20.00` llegan exactamente a `21.50`), etiquetado como `INF`. |
| **RV-04** | ¿Qué opciones muestra el diálogo `Cambiar estado:` cuando se abre desde `Disponible` o desde `Servicio de Calle` (donde en `P1·4` solo se ven 2 opciones porque se abrió desde `NO DISPONIBLE`)? | `RN-03`, `RN-04`, `TR-05`, `TR-06`, `TR-07` | El modal `S28` muestra siempre las 3 opciones (`Disponible`, `Servicio de Calle` y `No Disponible`), marcando la opción `No Disponible` con etiqueta `INF` para permitir regresar a `S02` sin reiniciar la app. |
| **RV-05** | ¿Por qué el ejemplo de calle en `P1·8` menciona `S/ 12` y la pantalla `P1·10` muestra `S/ 6.50`, y qué muestra `"Ver detalles >"` o la pantalla posterior a `FINALIZAR` en un viaje normal de app (`P2·12`)? | `RN-15`, `RN-23`, `TR-10`, `TR-25` | `P1·8` y `P1·10` se documentan como capturas de ejemplos distintos. Al pulsar `FINALIZAR` en viaje de app (`S11`), el simulador pasa por la pantalla de resumen de cobro `S14` (`INF`) antes del cierre; `"Ver detalles >"` despliega un desglose informativo marcado `PEN`. |
| **RV-06** | En `Cobrar vales` (`P3·10`, `P3·12`), ¿cómo se descuenta exactamente la comisión (`2 %` u otra) al acreditar el `Total seleccionado` en el `SALDO ACTUAL`? | `RN-41`, `RN-42`, `TR-61`, `TR-62` | Al confirmar `RECARGAR`, el simulador suma `totalSelectedSoles` al `SALDO ACTUAL` y muestra en el banner informativo tanto el monto bruto como el cálculo referencial con `2 %` de comisión, indicando `PEN`. |
| **RV-07** | ¿Cuál es el porcentaje de comisión cuando el conductor tiene `≤ 50` servicios en 7 días, la condición es `≥ 50` o `> 50` (discrepancia `C2`), y por qué el parche de `P3·10` dice `"últimos 0 días"`? | `RN-40`, `RN-41` | Se explica la discrepancia `C2`: el texto de `P3·10–11` establece 7 días y > 50 viajes, mientras la captura muestra `50` con `Comisión 2%`. El simulador no inventa otro porcentaje para `≤ 50` (muestra `"Comisión estándar (porcentaje no especificado en PDF — PEN)"`). |
| **RV-08** | Discrepancia `C1` entre las 9 claves del texto lateral de `P3·7` (`CIELO 3`, `A1`, `A2`, `OQ`, `LB`, `PUNTO PARAISO`) y las 11 filas visibles en la captura de la tabla `CLAVES`. | `RN-36` | En la pantalla `S24` (`claves`) se renderizan exactamente las dos tablas de la captura (`CLAVES` 1–11 y `Zonas de Trabajo` 1–11) y se incluye una pestaña/bloque adicional *"Claves mencionadas en texto de capacitación"* con la etiqueta `DOC-TEXTO / PEN`. |
| **RV-09** | ¿La app recuerda el último estado al cerrarse y volver a abrirse, o siempre inicia en `NO DISPONIBLE`? | `RN-01`, `TR-01` | Al abrir desde el escritorio (`S01` → `S02`) inicia siempre en `NO DISPONIBLE`, tal como enseña `P1·3`. |
| **RV-10** | ¿Qué contienen las pantallas `Comentarios`, `Información importante`, `Mis movimientos`, `Ver calificaciones y reseñas`, el detalle de cada falta en `Normas de Conducta` y la acción `CERRAR SESIÓN`? | `RN-32`, `RN-37`, `RN-46`, `TR-65`..`TR-69` | Al tocar cualquiera de esas opciones, el simulador muestra un aviso modal/banner `PEN` (*"Opción visible en la app (Versión 5.1.1), pero su pantalla interior no forma parte de los 4 manuales PDF"*), o en `CERRAR SESIÓN` ofrece regresar al escritorio `S01` (`INF`). |
| **RV-11** | En cierre de vale (`P4·4`, `P4·6`), ¿qué validaciones exactas bloquean el botón `COMPLETAR SERVICIO` (empresa obligatoria, mínimo 1 pasajero/destino, calificación de estrellas obligatoria)? | `RN-53`, `RN-54`, `RN-59`, `TR-38`, `TR-41`, `TR-42` | En `S15` (sin empresa) pulsar `COMPLETAR SERVICIO` resalta la alerta `"⚠ Falta seleccionar la empresa para completar el vale."` y dirige a `Completar Vale`. En `S17` (vale llenado) verifica que se haya asignado una puntuación de estrellas (`≥ 1★`, conforme a `P4·6`: *"también que hayamos puntuado al pasajero"*). |

---

## 13. Modelado de Estados y Máquina de Estados del Simulador

### 13.1 Inventario consolidado y exacto de los 31 estados (`S01` a `S31`)

La máquina de estados del Simulador H-E2 consta de **exactamente 31 estados discretos**, agrupados en **5 familias** (`1. Externo`: 1 estado `S01`; `2. Base`: 4 estados `S02`–`S05`; `3. Servicio`: 13 estados `S06`–`S18`; `4. Menú`: 9 estados `S19`–`S27`; `5. Modal`: 4 estados `S28`–`S31`; total `1 + 4 + 13 + 9 + 4 = 31`):

| ID Estado | Familia | Nombre técnico del estado | `screenId` (§3.1) | Descripción operativa del estado | Clasif. | Evidencia (`Doc·Pág`) |
|---|---|---|---|---|---|---|
| **`S01`** | 1. Externo | `ANDROID_HOME` | `escritorio` | Escritorio del celular con el ícono `Conductor` listo para abrir la app. | **DOC** | `P1·2` |
| **`S02`** | 2. Base | `IDLE_NO_DISPONIBLE` | `no-disponible` | Estado rojo `NO DISPONIBLE` (cara dormida, sin recepción de servicios). | **DOC** | `P1·3`, `P1·4`, `P1·11`, `P1·12` |
| **`S03`** | 2. Base | `IDLE_DISPONIBLE_ESPERA` | `disponible-espera` | Estado `Disponible` sin ofertas activas (`"En espera de solicitudes de taxi"`). | **DOC** | `P3·2` |
| **`S04`** | 2. Base | `IDLE_DISPONIBLE_LISTA` | `disponible-lista` | Estado `Disponible` mostrando la lista de tarjetas de viajes para seleccionar. | **DOC** | `P1·6`, `P2·3`, `P2·5` |
| **`S05`** | 2. Base | `IDLE_SERVICIO_CALLE` | `servicio-calle` | Estado azul `SERVICIO DE CALLE` con botón `Iniciar servicio`. | **DOC** | `P1·8` |
| **`S06`** | 3. Servicio | `SERVICE_DATOS_COTIZACION` | `datos-servicio` | Pantalla `← Datos del servicio` negociando precio con `−` y `+` antes de pulsar `ACEPTAR`. | **DOC** | `P2·5` |
| **`S07`** | 3. Servicio | `SERVICE_ESPERANDO_CLIENTE` | `esperando-cliente` | Mapa `"Esperando respuesta del cliente..."` con `"Conductores en cotización 1"` y botón `Cancelar`. | **DOC** | `P2·6` |
| **`S08`** | 3. Servicio | `VOUCHER_OFERTA_ENTRANTE` | `oferta-vale` | Oferta entrante de vale corporativo con panel amarillo (tocar = aceptar) y botón rojo `Rechazar`. | **DOC** | `P3·15`, `P4·2` |
| **`S09`** | 3. Servicio | `TRIP_RUMBO_ORIGEN_EN_SITIO` | `viaje-origen` | Viaje aceptado (app o vale) en camino al punto de recojo; botón principal azul **`EN SITIO`**. | **DOC** | `P2·7–10`, `P3·15`, `P4·2` |
| **`S10`** | 3. Servicio | `TRIP_EN_ORIGEN_INICIAR` | `viaje-origen` | Unidad ya en el punto de recojo esperando que suba el diamante; botón verde **`INICIAR SERVICIO`**. | **DOC** | `P2·11`, `P3·16`, `P4·3` |
| **`S11`** | 3. Servicio | `TRIP_EN_CURSO_DESTINO` | `viaje-destino` | Viaje de app o vale en tránsito hacia el destino; botón rojo **`FINALIZAR`**. | **DOC** | `P2·12`, `P3·16`, `P4·3` |
| **`S12`** | 3. Servicio | `STREET_TRIP_EN_CURSO` | `servicio-calle-en-curso` | Servicio de calle en curso (`Servicio`, `EFECTIVO`); botón rojo **`FINALIZAR`**. | **DOC** | `P1·9` |
| **`S13`** | 3. Servicio | `TRIP_INFO_DETALLE` | `info-viaje` | Subpantalla `← Información del viaje` con opción **`Cancelar viaje ✕`**. | **DOC** | `P2·10` |
| **`S14`** | 3. Servicio | `CLOSE_PRECIO_SUGERIDO` | `completar-servicio` | Pantalla de cierre con tarjeta verde de precio sugerido (`EFECTIVO S/ 6.50`) y botón **`COMPLETAR SERVICIO`**. | **DOC** | `P1·10` |
| **`S15`** | 3. Servicio | `CLOSE_VALE_PENDIENTE` | `completar-servicio` | Pantalla de cierre de vale corporativo con alerta `"⚠ Falta seleccionar la empresa"` y botón azul **`Completar Vale`**. | **DOC** | `P3·17`, `P4·4` |
| **`S16`** | 3. Servicio | `VOUCHER_FORM_DIGITAL` | `form-vale` | Formulario `← Vales digitales Taxitel` (Empresa, Pasajeros `+/✕`, Destinos `+/✕`, `Nota adicional`, `Guardar preliminar`). | **DOC** | `P3·18`, `P4·5` |
| **`S17`** | 3. Servicio | `CLOSE_VALE_COMPLETADO` | `completar-servicio` | Pantalla de cierre de vale con datos preliminares guardados (`04`, empresa, pasajeros, destinos, nota, `Editar Vale`, 5★ y `COMPLETAR SERVICIO`). | **DOC** | `P3·19`, `P4·6` |
| **`S18`** | 3. Servicio | `CHAT_OPERADORA_MENSAJES` | `mensajes` | Subpantalla `← Mensajes` (chat con la operadora, accesible desde `💬` o desde `Chat Base`). | **DOC** | `P1·11`, `P2·9` |
| **`S19`** | 4. Menú | `MENU_LATERAL_ABIERTO` | `menu-lateral` | Drawer del menú hamburguesa desplegado sobre la pantalla operativa activa. | **DOC** | `P3·2–6`, `P3·9`, `P3·12–13` |
| **`S20`** | 4. Menú | `MENU_PERFIL` | `perfil` | Pantalla `← Perfil` del conductor. | **DOC** | `P3·3` |
| **`S21`** | 4. Menú | `MENU_HISTORIAL` | `historial` | Pantalla `← Historial` de viajes con filtro `Sólo Vales` y calendario `Desde`/`Hasta`. | **DOC** | `P3·4` |
| **`S22`** | 4. Menú | `MENU_LLEGADAS_VUELOS` | `llegadas` | Pantalla `← Llegadas` (panel de vuelos AQP en vivo). | **DOC** | `P3·5` |
| **`S23`** | 4. Menú | `MENU_INFORMES_INDEX` | `informes` | Pantalla `← Informes` con opciones `1. Claves` y `2. Normas de Conducta`. | **DOC** | `P3·6` |
| **`S24`** | 4. Menú | `MENU_INFORMES_CLAVES` | `claves` | Pantalla `← Claves` (tablas `CLAVES` y `Zonas de Trabajo`). | **DOC** | `P3·7` |
| **`S25`** | 4. Menú | `MENU_INFORMES_NORMAS` | `normas-conducta` | Pantalla `← Normas de Conducta` (Manual 2026–2027 con buscador y filtros). | **DOC** | `P3·8` |
| **`S26`** | 4. Menú | `MENU_PAGOS_Y_RECARGAS` | `pagos-recargas` | Pantalla `✕ Pagos y recargas` (`1. + Recargas`, `2. Mis movimientos`). | **DOC** | `P3·9` |
| **`S27`** | 4. Menú | `MENU_COBRAR_VALES` | `cobrar-vales` | Pantalla `← Cobrar vales` (vista vacía o lista seleccionable de vales con `RECARGAR`). | **DOC** | `P3·10`, `P3·11` |
| **`S28`** | 5. Modal | `MODAL_CAMBIAR_ESTADO` | `dlg-cambiar-estado` | Diálogo modal `Cambiar estado:` (`Disponible`, `Servicio de Calle` [+ `No Disponible` inf.]). | **DOC** | `P1·4`, `P1·5`, `P1·7`, `P2·2` |
| **`S29`** | 5. Modal | `MODAL_ALERTA_EMERGENCIA` | `dlg-alerta` | Diálogo modal `¿Deseas enviar alerta de emergencia?` (`Cancelar` / `Enviar`). | **DOC** | `P1·12`, `P2·8` |
| **`S30`** | 5. Modal | `MODAL_CONFIRMAR_FINALIZAR` | `dlg-confirmar-finalizar` | Diálogo modal `¿Seguro desea finalizar este servicio?` (`Cancelar` / `Sí, finalizar`). | **DOC** | `P1·13` |
| **`S31`** | 5. Modal | `MODAL_RECARGA_EXITOSA` | `dlg-recarga-exitosa` | Diálogo modal `RECARGA EXITOSA` con check verde y botón `ACEPTAR`. | **DOC** | `P3·12` |

### 13.2 Diagramas de estados en Mermaid

#### A. Flujo operativo principal (Estados, Servicio de Calle, Viaje de App y Vales Corporativos)

```mermaid
stateDiagram-v2
    [*] --> S01: Inicio simulador
    S01 --> S02: TR-01 OPEN_APP (DOC P1·2-3)

    S02 --> S28: TR-02 OPEN_CHANGE_STATE_MODAL (DOC P1·4)
    S03 --> S28: TR-03 OPEN_CHANGE_STATE_MODAL (INF)
    S04 --> S28: TR-03 OPEN_CHANGE_STATE_MODAL (INF)
    S05 --> S28: TR-03 OPEN_CHANGE_STATE_MODAL (INF)

    S28 --> S04: TR-04 SELECT_STATE_DISPONIBLE (DOC P1·5,P2·2-3)
    S28 --> S05: TR-05 SELECT_STATE_CALLE (DOC P1·7-8)
    S28 --> S02: TR-06 SELECT_STATE_NO_DISPONIBLE (PEN RV-04)
    S28 --> S02: TR-07 CLOSE_MODAL (INF)

    S03 --> S04: TR-08 TOGGLE_OFFERS_ARRIVAL (DOC P3·2,P2·3)
    S04 --> S03: TR-08 TOGGLE_OFFERS_ARRIVAL (INF)

    state "Flujo Servicio de Calle (PARTE 1)" as Calle {
        S05 --> S12: TR-09 START_STREET_SERVICE (DOC P1·8-9)
        S12 --> S14: TR-10 FINISH_TRIP_FINALIZAR (DOC P1·9-10)
        S14 --> S30: TR-11 REQUEST_COMPLETE_SERVICE (INF P1·10,13)
        S30 --> S14: TR-13 CLOSE_MODAL / Cancelar (INF P1·13)
    }
    S30 --> S05: TR-12 CONFIRM_FINISH_SERVICE (PEN RV-01)

    state "Flujo Viaje de Aplicativo (PARTE 2)" as ViajeApp {
        S04 --> S06: TR-14 SELECT_OFFER (DOC P2·5)
        S06 --> S06: TR-15 ADJUST_QUOTE_PRICE -/+ (DOC P2·5)
        S06 --> S07: TR-16 SUBMIT_QUOTE / ACEPTAR (DOC P2·5-6)
        S07 --> S04: TR-17 CANCEL_QUOTE (INF P2·6)
        S07 --> S09: TR-18 SIMULATE_CLIENT_ACCEPT_QUOTE (DOC P2·6-7)
        S07 --> S04: TR-19 SIMULATE_CLIENT_REJECT_QUOTE (PEN RV-02)
        S09 --> S13: TR-20 OPEN_TRIP_INFO (DOC P2·10)
        S13 --> S09: TR-21 BACK_FROM_SUBSCREEN (INF P2·10)
        S13 --> S04: TR-22 CANCEL_ACTIVE_TRIP (DOC/PEN P2·10)
        S09 --> S10: TR-23 ARRIVE_AT_PICKUP_EN_SITIO (DOC P2·7,11)
        S10 --> S11: TR-24 START_TRIP_INICIAR_SERVICIO (DOC P2·11-12)
        S11 --> S14: TR-25 FINISH_TRIP_FINALIZAR [pago!=VALE] (INF P2·12)
    }

    state "Flujo Vale Corporativo (PARTE 4 / PARTE 3)" as Vale {
        S04 --> S08: TR-32 RECEIVE_VOUCHER_OFFER (DOC P4·2)
        S08 --> S09: TR-33 ACCEPT_VOUCHER_OFFER [panel amarillo] (DOC P4·2)
        S08 --> S02: TR-34 REJECT_VOUCHER_OFFER [Rechazar] (DOC P4·2)
        S11 --> S15: TR-37 FINISH_TRIP_FINALIZAR [pago==VALE] (DOC P4·3-4)
        S15 --> S16: TR-39 OPEN_VOUCHER_FORM [Completar Vale] (DOC P4·4-5)
        S16 --> S17: TR-40 SAVE_VOUCHER_PRELIMINARY (DOC P4·5-6)
        S17 --> S16: TR-41 OPEN_VOUCHER_FORM [Editar Vale] (DOC P4·6)
    }
    S17 --> S04: TR-42 REQUEST_COMPLETE_SERVICE [rating>=1] (DOC/PEN P4·6)
```

#### B. Flujo del Menú Hamburguesa, Informes y Recargas (`PARTE 3`)

```mermaid
stateDiagram-v2
    state "Pantallas Base (S02, S03, S04, S05)" as Base
    Base --> S19: TR-49 OPEN_HAMBURGER_MENU (DOC P3·2)
    S19 --> Base: TR-50 CLOSE_HAMBURGER_MENU (INF)
    S19 --> S19: TR-64 TOGGLE_NIGHT_MODE (DOC P3·13)

    S19 --> S20: TR-51 NAV_MENU_PERFIL (DOC P3·3)
    S19 --> S21: TR-52 NAV_MENU_HISTORIAL (DOC P3·4)
    S19 --> S22: TR-53 NAV_MENU_LLEGADAS (DOC P3·5)
    S19 --> S23: TR-54 NAV_MENU_INFORMES (DOC P3·6)
    S19 --> S26: TR-58 NAV_MENU_RECARGAS (DOC P3·9)

    S23 --> S24: TR-55 NAV_INFORMES_CLAVES (DOC P3·6-7)
    S23 --> S25: TR-56 NAV_INFORMES_NORMAS (DOC P3·6,8)
    S24 --> S23: TR-57 BACK_FROM_SUBSCREEN (INF)
    S25 --> S23: TR-57 BACK_FROM_SUBSCREEN (INF)

    S26 --> S27: TR-59 NAV_RECARGAS_COBRAR_VALES (DOC P3·9-10)
    S27 --> S27: TR-60 TOGGLE_VOUCHER_CHECKBOX (DOC P3·10)
    S27 --> S31: TR-61 SUBMIT_RECHARGE [total>0] (DOC P3·10,12)
    S31 --> S19: TR-62 ACK_RECHARGE_SUCCESS [+saldo] (DOC P3·12)
```

### 13.3 Diagramas de secuencia de los cuatro procedimientos principales

```mermaid
sequenceDiagram
    autonumber
    actor C as Conductor
    participant UI as ScreenRenderer (H-E2)
    participant ENG as SimulationEngineService
    participant SM as StateMachine + SimulationRules

    Note over C,SM: Procedimiento A — Cotizar y realizar un viaje de aplicativo (PARTE 2)
    C->>UI: Toca tarjeta de oferta en disponible-lista (S04)
    UI->>ENG: dispatch({type: 'SELECT_OFFER', payload: {offerId}})
    ENG->>SM: evaluateTransition(S04, SELECT_OFFER) -> TR-14 (DOC P2·5)
    SM-->>UI: Estado S06 (datos-servicio, quotedPrice = 20.00)
    loop Negociar con − / +
        C->>UI: Toca botón '+'
        UI->>ENG: dispatch({type: 'ADJUST_QUOTE_PRICE', payload: {delta: +0.50}})
        ENG->>SM: TR-15 -> quotedPrice = 21.50 (DOC/INF P2·5)
    end
    C->>UI: Toca botón verde 'ACEPTAR'
    UI->>ENG: dispatch({type: 'SUBMIT_QUOTE'})
    ENG->>SM: TR-16 -> Estado S07 (esperando-cliente, DOC P2·6)
    C->>UI: Avanza escenario: Cliente acepta propuesta
    UI->>ENG: dispatch({type: 'SIMULATE_CLIENT_ACCEPT_QUOTE'})
    ENG->>SM: TR-18 -> Estado S09 (viaje-origen con botón EN SITIO, DOC P2·7)
    C->>UI: Toca 'EN SITIO' al llegar al punto
    UI->>ENG: dispatch({type: 'ARRIVE_AT_PICKUP_EN_SITIO'})
    ENG->>SM: TR-23 -> Estado S10 (botón verde INICIAR SERVICIO, DOC P2·11)
    C->>UI: Toca 'INICIAR SERVICIO' con el diamante a bordo
    UI->>ENG: dispatch({type: 'START_TRIP_INICIAR_SERVICIO'})
    ENG->>SM: TR-24 -> Estado S11 (viaje-destino con botón rojo FINALIZAR, DOC P2·12)

    Note over C,SM: Procedimiento B — Llenado de Vale Corporativo y Cobro de Recarga (PARTES 3 y 4)
    C->>UI: En S11 (viaje con VALE CORPORATIVO) toca 'FINALIZAR'
    UI->>ENG: dispatch({type: 'FINISH_TRIP_FINALIZAR'})
    ENG->>SM: TR-37 -> Estado S15 (CLOSE_VALE_PENDIENTE, alerta falta empresa, DOC P4·4)
    C->>UI: Toca botón azul 'Completar Vale'
    UI->>ENG: dispatch({type: 'OPEN_VOUCHER_FORM'})
    ENG->>SM: TR-39 -> Estado S16 (form-vale, DOC P4·5)
    C->>UI: Selecciona Empresa, añade pasajeros (+), destinos (+), Nota adicional y toca 'Guardar preliminar'
    UI->>ENG: dispatch({type: 'SAVE_VOUCHER_PRELIMINARY', payload: draft})
    ENG->>SM: Valida RN-56/RN-57 -> TR-40 -> Estado S17 (CLOSE_VALE_COMPLETADO, DOC P4·6)
    C->>UI: Marca 5 estrellas y toca 'COMPLETAR SERVICIO'
    UI->>ENG: dispatch({type: 'REQUEST_COMPLETE_SERVICE'})
    ENG->>SM: TR-42 -> Cierra servicio y registra vale confirmado
```

### 13.4 Matriz completa y verificada de las 70 transiciones (`TR-01` a `TR-70`)

Cada una de las **70 transiciones** tiene identificador único, estado inicial, evento, condición (guarda), acción sobre `SimulationState`, estado final, evidencia (`Doc·Pág`) y clasificación (`DOC`, `INF`, `PEN`):

| ID | Estado inicial | Evento (`SimulationActionType`) | Condición (Guarda) | Acción sobre `SimulationState` | Estado final | Evidencia (`Doc·Pág`) | Clasif. |
|---|---|---|---|---|---|---|---|
| **TR-01** | `S01` | `OPEN_APP` | Siempre | `driverStatus = 'NO_DISPONIBLE'`, abre la app desde el ícono `Conductor` | `S02` | `P1·2`, `P1·3` | **DOC** |
| **TR-02** | `S02` | `OPEN_CHANGE_STATE_MODAL` | Siempre | `previousStateId = 'S02'`, abre `dlg-cambiar-estado` | `S28` | `P1·4` | **DOC** |
| **TR-03** | `S03`, `S04`, `S05` | `OPEN_CHANGE_STATE_MODAL` | Siempre | `previousStateId = currentStateId`, abre `dlg-cambiar-estado` desde barra inferior | `S28` | `P1·6`, `P1·8`, `P3·2` | **INF** |
| **TR-04** | `S28` | `SELECT_STATE_DISPONIBLE` | Siempre | `driverStatus = 'DISPONIBLE'`, cierra modal y muestra lista de ofertas | `S04` | `P1·5`, `P1·6`, `P2·2–3` | **DOC** |
| **TR-05** | `S28` | `SELECT_STATE_CALLE` | Siempre | `driverStatus = 'SERVICIO_CALLE'`, cierra modal y muestra pantalla azul | `S05` | `P1·7`, `P1·8` | **DOC** |
| **TR-06** | `S28` | `SELECT_STATE_NO_DISPONIBLE` | `driverStatus !== 'NO_DISPONIBLE'` | `driverStatus = 'NO_DISPONIBLE'`, activa aviso `RV-04` | `S02` | `P1·3–4` (`RV-04`) | **PEN** |
| **TR-07** | `S28` | `CLOSE_MODAL` | Siempre | Cierra `dlg-cambiar-estado` sin cambiar estado | `previousStateId` (`S02`..`S05`) | `P1·4` | **INF** |
| **TR-08** | `S03` ↔ `S04` | `TOGGLE_OFFERS_ARRIVAL` | `driverStatus === 'DISPONIBLE'` | Alterna entre vista `"En espera de solicitudes"` (`P3·2`) y lista de ofertas (`P2·3`) | `S04` / `S03` | `P2·3`, `P3·2` | **DOC / INF** |
| **TR-09** | `S05` | `START_STREET_SERVICE` | Siempre | Crea `activeTrip` (`kind: 'CALLE'`, `paymentMethod: 'EFECTIVO'`, `priceSoles: 6.50`) | `S12` | `P1·8`, `P1·9` | **DOC** |
| **TR-10** | `S12` | `FINISH_TRIP_FINALIZAR` | Siempre | Pasa a pantalla de precio sugerido (`EFECTIVO S/ 6.50`) | `S14` | `P1·9`, `P1·10` | **DOC** |
| **TR-11** | `S14` | `REQUEST_COMPLETE_SERVICE` | Siempre | Abre diálogo `¿Seguro desea finalizar este servicio?` sobre `S14` | `S30` | `P1·10`, `P1·13` | **INF** |
| **TR-12** | `S30` | `CONFIRM_FINISH_SERVICE` | `activeTrip.kind === 'CALLE'` | Limpia `activeTrip`, registra aviso `RV-01` y regresa a `S05` (con opción a `S02`) | `S05` | `P1·13` (`RV-01`) | **PEN** |
| **TR-13** | `S30` | `CLOSE_MODAL` | Botón `Cancelar` | Cierra el diálogo `S30` y permanece en la pantalla de precio sugerido | `S14` | `P1·13` | **INF** |
| **TR-14** | `S04` | `SELECT_OFFER` | Oferta válida seleccionada | Carga datos de oferta en `selectedOfferId` y `quotedPriceSoles` (ej. `21.50`) | `S06` | `P2·5` | **DOC** |
| **TR-15** | `S06` | `ADJUST_QUOTE_PRICE` | `minQuote <= price + delta <= maxQuote` | Suma o resta `quoteStepSoles` (`S/ 0.50`, `RV-03`) a `quotedPriceSoles` | `S06` | `P2·5` (`RV-03`) | **DOC / INF** |
| **TR-16** | `S06` | `SUBMIT_QUOTE` | Botón verde `ACEPTAR` | Envía propuesta de precio y pasa al mapa de espera de respuesta del cliente | `S07` | `P2·5`, `P2·6` | **DOC** |
| **TR-17** | `S07` | `CANCEL_QUOTE` | Botón rojo `Cancelar` | Cancela la cotización en espera y regresa a la lista de viajes disponibles | `S04` | `P2·6` (`RV-02`) | **INF** |
| **TR-18** | `S07` | `SIMULATE_CLIENT_ACCEPT_QUOTE` | Cliente acepta propuesta | Inicializa `activeTrip` (`kind: 'APP'`, `CRHISTIAN`, `YAPE`/`EFECTIVO`) | `S09` | `P2·6`, `P2·7` | **DOC** |
| **TR-19** | `S07` | `SIMULATE_CLIENT_REJECT_QUOTE` | Cliente rechaza / expira | Limpia cotización, activa banner `RV-02` (`PEN`) y regresa a la lista de viajes | `S04` | `P2·6` (`RV-02`) | **PEN** |
| **TR-20** | `S09` | `OPEN_TRIP_INFO` | Botón `Información ⓘ` | `previousStateId = 'S09'`, abre `← Información del viaje` | `S13` | `P2·10` | **DOC** |
| **TR-21** | `S13` | `BACK_FROM_SUBSCREEN` | Flecha `←` | Regresa de `Información del viaje` a la pantalla activa del servicio (`S09`..`S11`) | `S09` (o `previousStateId`) | `P2·10` | **INF** |
| **TR-22** | `S13` | `CANCEL_ACTIVE_TRIP` | Botón rojo `Cancelar viaje ✕` | Anula el viaje actual, limpia `activeTrip` y regresa a `Disponible` con aviso `PEN` | `S04` | `P2·10` (`RV-05`) | **DOC / PEN** |
| **TR-23** | `S09` | `ARRIVE_AT_PICKUP_EN_SITIO` | Botón azul `EN SITIO` | Registra llegada al punto de recojo; el botón principal pasa a `INICIAR SERVICIO` | `S10` | `P2·7`, `P2·11`, `P4·2–3` | **DOC** |
| **TR-24** | `S10` | `START_TRIP_INICIAR_SERVICIO` | Botón verde `INICIAR SERVICIO` | Inicia el traslado con el diamante a bordo; encabezado cambia a `Destino:` y botón a `FINALIZAR` | `S11` | `P2·11`, `P2·12`, `P4·3` | **DOC** |
| **TR-25** | `S11` | `FINISH_TRIP_FINALIZAR` | `activeTrip.kind === 'APP'` | Pasa a pantalla de cierre con importe del servicio (`RV-05`) | `S14` | `P2·12`, `P1·10` (`RV-05`) | **INF** |
| **TR-26** | `S30` | `CONFIRM_FINISH_SERVICE` | `activeTrip.kind === 'APP'` | Finaliza el viaje de app, agrega registro al `Historial` y vuelve a `S04` (`RV-01`) | `S04` | `P1·13`, `P2·12` (`RV-01`) | **PEN** |
| **TR-27** | `S06` | `BACK_FROM_SUBSCREEN` | Flecha `←` en `Datos del servicio` | Regresa sin cotizar a la lista de servicios disponibles | `S04` | `P2·5` | **INF** |
| **TR-28** | `S10` | `OPEN_TRIP_INFO` | Botón `Información ⓘ` | `previousStateId = 'S10'`, abre `← Información del viaje` | `S13` | `P2·10`, `P2·11` | **INF** |
| **TR-29** | `S11` | `OPEN_TRIP_INFO` | Botón `Información ⓘ` | `previousStateId = 'S11'`, abre `← Información del viaje` | `S13` | `P2·10`, `P2·12` | **INF** |
| **TR-30** | `S09`, `S10`, `S11`, `S13` | `SIMULATE_EXTERNAL_SHORTCUT` | Botón `Waze`, `Google Maps` o `Llamar 📞` | Muestra notificación local segura (*"Simulación: abriría Waze / Maps / Llamada al cliente"*) sin salir de la app | Mismo estado (`S09`..`S13`) | `P2·7–12` | **INF** |
| **TR-31** | `S14` | `TAP_UNDOCUMENTED_OPTION` | Enlace `"Ver detalles >"` | Muestra desglose informativo local con etiqueta `PEN` (`RV-05`) | `S14` | `P1·10`, `P4·4` (`RV-05`) | **PEN** |
| **TR-32** | `S03`, `S04` | `RECEIVE_VOUCHER_OFFER` | Simulación de oferta de vale | Presenta la pantalla de oferta de vale corporativo con panel amarillo y botón `Rechazar` | `S08` | `P3·15`, `P4·2` | **DOC** |
| **TR-33** | `S08` | `ACCEPT_VOUCHER_OFFER` | Tocar en el panel amarillo | Crea `activeTrip` (`kind: 'VALE'`, `paymentMethod: 'VALE_CORPORATIVO'`), reinicia `voucherDraft` y pasa a `Origen:` (`EN SITIO`) | `S09` | `P3·15`, `P4·2` | **DOC** |
| **TR-34** | `S08` | `REJECT_VOUCHER_OFFER` | Botón rojo `Rechazar` | **Anula el servicio y cambia `driverStatus = 'NO_DISPONIBLE'`** | `S02` | `P3·15`, `P4·2` | **DOC** |
| **TR-35** | `S09` *(vale)* | `ARRIVE_AT_PICKUP_EN_SITIO` | `activeTrip.kind === 'VALE'` | Equivalente a `TR-23` en viaje con etiqueta amarilla `VALE CORPORATIVO` | `S10` | `P3·15–16`, `P4·2–3` | **DOC** |
| **TR-36** | `S10` *(vale)* | `START_TRIP_INICIAR_SERVICIO` | `activeTrip.kind === 'VALE'` | Equivalente a `TR-24` en viaje con etiqueta amarilla `VALE CORPORATIVO` | `S11` | `P3·16`, `P4·3` | **DOC** |
| **TR-37** | `S11` | `FINISH_TRIP_FINALIZAR` | `activeTrip.kind === 'VALE'` | Abre pantalla de cierre de vale corporativo en estado `"⚠ Por confirmar"` (falta empresa) | `S15` | `P3·16–17`, `P4·3–4` | **DOC** |
| **TR-38** | `S15` | `REQUEST_COMPLETE_SERVICE` | `!voucherDraft.isSavedPreliminary` | Bloquea el cierre y resalta la alerta `"⚠ Falta seleccionar la empresa para completar el vale."` (`RV-11`) | `S15` | `P3·17`, `P4·4` (`RV-11`) | **DOC / INF** |
| **TR-39** | `S15` | `OPEN_VOUCHER_FORM` | Botón azul `Completar Vale` | Abre el formulario `← Vales digitales Taxitel` | `S16` | `P3·17–18`, `P4·4–5` | **DOC** |
| **TR-40** | `S16` | `SAVE_VOUCHER_PRELIMINARY` | `company !== '' && passengers.length >= 1 && destinations.length >= 1` | Guarda `voucherDraft` (`isSavedPreliminary = true`) y pasa a la vista de resumen del vale con código `04` y botón `Editar Vale` | `S17` | `P3·18–19`, `P4·5–6` | **DOC** |
| **TR-41** | `S17` | `OPEN_VOUCHER_FORM` | Botón azul `Editar Vale` | Reabre `← Vales digitales Taxitel` conservando los datos del `voucherDraft` | `S16` | `P3·17, 19`, `P4·4, 6` | **DOC** |
| **TR-42** | `S17` | `REQUEST_COMPLETE_SERVICE` | `voucherDraft.isSavedPreliminary && passengerRatingGiven >= 1` | Completa el servicio de vale corporativo, agrega el vale a la lista de `Cobrar vales` y al `Historial`, y regresa a `S04` (`RV-01`) | `S04` | `P3·19`, `P4·6` (`RV-01`) | **DOC / PEN** |
| **TR-43** | `S15`, `S17` | `SET_PASSENGER_RATING` | `1 <= stars <= 5` | Actualiza `activeTrip.passengerRatingGiven` y observación del pasajero | Mismo (`S15` o `S17`) | `P3·17, 19`, `P4·4, 6` | **DOC** |
| **TR-44** | `S16` | `BACK_FROM_SUBSCREEN` | Flecha `←` en `Vales digitales Taxitel` | Regresa sin guardar cambios a `S15` (si no había preliminar) o a `S17` (si ya existía) | `S15` / `S17` | `P3·18`, `P4·5` | **INF** |
| **TR-45** | `S02`, `S03`, `S04`, `S05` | `OPEN_OPERATOR_CHAT` | Botón `💬` de barra inferior | `previousStateId = currentStateId`, abre `← Mensajes` | `S18` | `P1·11` | **DOC** |
| **TR-46** | `S09`, `S10`, `S11`, `S12` | `OPEN_OPERATOR_CHAT` | Botón `Chat Base` en servicio | `previousStateId = currentStateId`, abre `← Mensajes` durante el viaje | `S18` | `P1·9`, `P2·9` | **DOC** |
| **TR-47** | `S18` | `SEND_OPERATOR_MESSAGE` | Texto no vacío | Añade el mensaje del conductor a `operatorMessages` (simulación local) | `S18` | `P1·11`, `P2·9` | **INF** |
| **TR-48** | `S18` | `BACK_FROM_SUBSCREEN` | Flecha `←` en `Mensajes` | Regresa al estado previo desde el que se abrió el chat (`S02`..`S12`) | `previousStateId` | `P1·11`, `P2·9` | **INF** |
| **TR-49** | `S02`, `S03`, `S04`, `S05` | `OPEN_HAMBURGER_MENU` | Botón `☰` superior izquierdo | `previousStateId = currentStateId`, despliega el drawer del menú lateral | `S19` | `P3·2`, `P1·3` | **DOC** |
| **TR-50** | `S19` | `CLOSE_HAMBURGER_MENU` | Tocar fuera del drawer / tecla `Esc` | Cierra el menú lateral y vuelve a la pantalla operativa base | `previousStateId` (`S02`..`S05`) | `P3·2` | **INF** |
| **TR-51** | `S19` | `NAV_MENU_PERFIL` | Opción `Perfil` | Abre la pantalla `← Perfil` | `S20` | `P3·3` | **DOC** |
| **TR-52** | `S19` | `NAV_MENU_HISTORIAL` | Opción `Historial` | Abre la pantalla `← Historial` | `S21` | `P3·4` | **DOC** |
| **TR-53** | `S19` | `NAV_MENU_LLEGADAS` | Opción `Llegadas` | Abre la pantalla `← Llegadas` (vuelos AQP) | `S22` | `P3·5` | **DOC** |
| **TR-54** | `S19` | `NAV_MENU_INFORMES` | Opción `Informes` | Abre la pantalla `← Informes` | `S23` | `P3·6` | **DOC** |
| **TR-55** | `S23` | `NAV_INFORMES_CLAVES` | Opción `1. Claves >` | Abre la pantalla `← Claves` (tablas de claves y zonas) | `S24` | `P3·6`, `P3·7` | **DOC** |
| **TR-56** | `S23` | `NAV_INFORMES_NORMAS` | Opción `2. Normas de Conducta >` | Abre la pantalla `← Normas de Conducta` | `S25` | `P3·6`, `P3·8` | **DOC** |
| **TR-57** | `S24`, `S25` | `BACK_FROM_SUBSCREEN` | Flecha `←` en `Claves` o `Normas` | Regresa al submenú `← Informes` | `S23` | `P3·7`, `P3·8` | **INF** |
| **TR-58** | `S19` | `NAV_MENU_RECARGAS` | Opción `Recargas` | Abre la pantalla `✕ Pagos y recargas` | `S26` | `P3·9` | **DOC** |
| **TR-59** | `S26` | `NAV_RECARGAS_COBRAR_VALES` | Opción `1. + Recargas >` | Abre la pantalla `← Cobrar vales` | `S27` | `P3·9`, `P3·10` | **DOC** |
| **TR-60** | `S27` | `TOGGLE_VOUCHER_CHECKBOX` | Marcar/desmarcar vale (o todos) | Actualiza `selectedVoucherIds` y recalcula `totalSelectedSoles` | `S27` | `P3·10`, `P3·11` | **DOC** |
| **TR-61** | `S27` | `SUBMIT_RECHARGE` | `totalSelectedSoles > 0` y botón `RECARGAR` | Abre el diálogo modal `RECARGA EXITOSA` | `S31` | `P3·10`, `P3·12` | **DOC** |
| **TR-62** | `S31` | `ACK_RECHARGE_SUCCESS` | Botón `ACEPTAR` | Incrementa `driverBalanceSoles` con el monto recargado (`RV-06`), retira los vales cobrados y muestra el menú lateral con el `SALDO ACTUAL` actualizado | `S19` | `P3·12` (`RV-06`) | **DOC** |
| **TR-63** | `S27` | `BACK_FROM_SUBSCREEN` | Flecha `←` o botón `Cancelar` | Regresa de `Cobrar vales` a `Pagos y recargas` limpiando selección | `S26` | `P3·10` | **INF** |
| **TR-64** | `S19` | `TOGGLE_NIGHT_MODE` | Opción `Desactivar/Activar Modo Nocturno` | Conmuta `theme` entre `'dark'` y `'light'` en todo el simulador | `S19` | `P3·13` | **DOC** |
| **TR-65** | `S20`, `S21`, `S22`, `S23`, `S26` | `BACK_FROM_SUBSCREEN` | Flecha `←` o botón `✕` | Regresa desde cualquier sección de primer nivel del menú al drawer `menu-lateral` | `S19` | `P3·3–9` | **INF** |
| **TR-66** | `S20` | `TOGGLE_PROFILE_DELIVERIES` | Switch `"Visualizar solicitudes de envíos"` | Alterna `filters.showDeliveryRequests` en `Perfil` | `S20` | `P3·3` | **INF** |
| **TR-67** | `S21` | `TOGGLE_HISTORY_ONLY_VOUCHERS` | Switch `"Sólo Vales"` o cambio de fechas | Filtra en vivo la lista de viajes del `Historial` (todos vs. solo `VALE PAGADO`) | `S21` | `P3·4` | **DOC** |
| **TR-68** | `S19`, `S20`, `S22`, `S25`, `S26` | `TAP_UNDOCUMENTED_OPTION` | `Comentarios`, `Información importante`, `Mis movimientos`, `CERRAR SESIÓN`, filtros de `Llegadas`/`Normas` | En filtros de `Llegadas`/`Normas` cambia la pestaña/chip; en opciones sin pantalla en PDF muestra el aviso `PEN` (`RV-10`) | Mismo estado (o `S01` si confirma cerrar sesión) | `P3·2, 3, 5, 8, 9` (`RV-10`) | **PEN** |
| **TR-69** | `S02`, `S03`, `S04`, `S05`, `S09`, `S10`, `S11`, `S12` | `OPEN_EMERGENCY_MODAL` | Botón `⚠` (barra inferior) o botón `A50` (servicio) | `previousStateId = currentStateId`, abre `¿Deseas enviar alerta de emergencia?` | `S29` | `P1·12`, `P2·8` | **DOC** |
| **TR-70** | `S29` | `CONFIRM_SEND_EMERGENCY` o `CLOSE_MODAL` | Botón `Enviar` o `Cancelar` | Cierra el modal `S29`, regresa a `previousStateId` y, si pulsó `Enviar`, muestra confirmación local segura (*"Simulación: Alerta de emergencia enviada a central Taxitel"*) | `previousStateId` | `P1·12`, `P2·8` | **DOC / INF** |

### 13.5 Protocolo de simulación segura para transiciones `INF` y `PEN`

1. Toda transición ejecutada por `StateMachine` devuelve `{ nextState, transition }`.
2. Si `transition.classification === 'INF'` o `'PEN'`, `SimulationEngineService` puebla `state.lastNotice` con la clasificación, la explicación en lenguaje llano y la referencia `RV-01`..`RV-11`.
3. `UnconfirmedBehaviorBannerComponent` muestra ese aviso en la franja superior/lateral del simulador (fuera de la pantalla del teléfono para no contaminar la interfaz de Taxitel), permitiendo al conductor distinguir con total claridad qué es **comportamiento oficial documentado en el PDF (`DOC`)** y qué es **continuidad de simulación (`INF`/`PEN`)**.

---

## 14. Seguridad, Privacidad, Accesibilidad y Rendimiento

### 14.1 Protección de datos personales reales en capturas, diferencia de capas y control de acceso obligatorio

La auditoría de los 4 PDF identificó datos personales y operativos reales en las imágenes originales que exigen protección rigurosa:
- **Identidad de conductor y vehículo (`P3·2–6, 9, 12, 13`):** nombre completo `JORGEE YUCRAA CALL`, unidad `X13`, vehículo `TOYOTA PRIUS - BLANCO`, placa `1DD-EDD`, saldo `S/ 480.75`.
- **Identidad y fotografía de cliente (`P2·7–12`, `P3·4, 15–19`, `P4·2–6`):** nombre completo `CRHISTIAN ZIEGLER PACORI PAUCAR` y su fotografía de perfil.
- **Datos corporativos y operativos (`P1·11`, `P3·10, 18`):** empresa `KOMATSU MITSUI`, `PEPITO PRUEBA TAXITEL`, direcciones de recojo (`Junin Mz.5 - Lt.1`, `Semirural Pachacutec`) y mensajes internos de la central.

**Evaluación de exposición de datos personales por modo de funcionamiento:**
1. **En el Modo Capacitación (y en el botón *"Ver captura original del PDF"* del Modo Exploración):** se renderizan las **capturas originales extraídas de los PDF** (`public/content/parte1..4/img/*.webp`). Dado que la regla de integridad documental (`§7.4`, `DA-06`) prohíbe retocar o alterar los píxeles originales, **estas imágenes `.webp` NO están anonimizadas** y sí se incluyen en el bundle estático `dist/` para que el navegador pueda mostrarlas.
2. **En el Modo Exploración (componentes reconstruidos del Simulador H-E2):** los textos provienen de `seed-data.json` y se pueden anonimizar activando `useAnonymizedNamesInSimulator: true` (`CONDUCTOR DEMO X13`, `PASAJERO DEMO`, placa `ABC-123`). Sin embargo, **anonimizar el simulador no elimina los datos personales de las capturas `.webp` del Modo Capacitación**.

**Diferenciación estricta de las 4 capas de protección (prohibido confundirlas):**

| Capa | Mecanismo técnico | Qué protege realmente | Qué NO protege (limitación) |
|---|---|---|---|
| **1. Control de versiones** | Repositorio GitHub **Privado** + exclusión en `.gitignore` (`DA-08`) | Protege el código fuente y evita que terceros vean el repositorio en GitHub. | **No protege el sitio web desplegado:** un repositorio privado puede desplegarse en una URL pública si el hosting no tiene control de acceso. |
| **2. Exclusión en el build** | `content-source/` y `tools/` excluidos de `angular.json` (`assets`) | Impide que los 4 PDF brutos, las maestras PNG sin pérdida y la hoja `review/index.html` se copien a `dist/`. | Las capturas `.webp` de `public/content/parte1..4/img/` **sí se copian a `dist/`**, por lo que siguen conteniendo los datos visibles en las capturas. |
| **3. Anti-indexación web (medida complementaria)** | `public/robots.txt` (`Disallow: /`) + `<meta name="robots" content="noindex, nofollow, noarchive">` | Solicita a los motores de búsqueda (Google, Bing) que no indexen la página. | **NO es autenticación ni control de acceso.** Una URL pública con `noindex` y `robots.txt` sigue siendo **públicamente accesible** para cualquiera que conozca el enlace, consulte registros CT de certificados TLS o ignore `robots.txt`. **Prohibido presentar una URL pública no indexable como si fuera privada.** |
| **4. Control de acceso real al sitio desplegado (obligatorio)** | **Cloudflare Access (Zero Trust)** o pasarela de autenticación equivalente delante del dominio desplegado (`DA-03`) | **Exige autenticación real** (PIN por correo autorizado, lista de correos de conductores o proveedor de identidad) en el borde de Cloudflare **antes** de servir cualquier archivo HTML, JS, JSON o imagen `.webp`. | Es el **único** mecanismo que convierte el despliegue en privado. |

**Política obligatoria de privacidad y despliegue (`DA-03`, `DA-26`):**
1. **Requisito obligatorio antes de compartir una URL externa:** mientras la aplicación sirva las capturas originales no anonimizadas del Modo Capacitación, es **obligatorio proteger el dominio desplegado con Cloudflare Access (Zero Trust)** (o autenticación equivalente) antes de compartir la URL con conductores o revisores externos.
2. **Única condición para una URL pública sin autenticación:** solo podría abrirse al público general sin Cloudflare Access si el responsable técnico autoriza expresamente esa exposición (`DA-03`) o autoriza generar un lote derivado de capturas con censura/desenfoque de PII (`DA-26`) además de activar `useAnonymizedNamesInSimulator: true`.
3. **Bloqueo de despliegue:** el despliegue permanece bloqueado hasta contar con autorización expresa del responsable técnico.

### 14.2 Separación entre contenido privado (`content-source/`) y publicado (`public/content/`)

- `content-source/` (que contiene los PDF originales, las maestras PNG sin comprimir y la hoja de revisión `review/index.html`) y `tools/pdf-extract/` están excluidos de `angular.json` (`assets`): **jamás se copian a `dist/`** (verificado automáticamente por `audit-security.mjs` en `T8.2`).
- En `dist/taxitel-capacitacion/browser/` únicamente se publican el bundle compilado de Angular, los JSON de `public/content/` y las capturas `.webp` optimizadas (protegidas en despliegue por Cloudflare Access según §14.1).
- **Ausencia total de credenciales:** el frontend no contiene claves de API, tokens, URLs de servidores internos de Taxitel ni variables de entorno secretas.
- **Aislamiento de operaciones críticas:** los botones `Enviar` (alerta de emergencia `A50`/`⚠`), `RECARGAR` (cobro de vales), `ACEPTAR` (cotización), `Guardar preliminar` (vale digital), `Enviar` (chat con operadora) y los íconos de `Teléfono 📞`, `Waze` y `Google Maps` están implementados como **transiciones puras en memoria** (`StateMachine`). No existe ninguna llamada `fetch`/`HttpClient.post` ni navegación a esquemas `tel:` o URLs externas.

### 14.3 Manejo de errores, accesibilidad, diseño responsive y rendimiento

1. **Manejo resiliente de errores:**
   - Si `ContentService` falla al cargar un `module.json` o un `stepIndex` en la URL está fuera de rango (`< 1` o `> totalSteps`), `TrainingPlayerComponent` redirige limpiamente al paso `1` o muestra un estado de recuperación con botón *"Volver al listado de módulos"*.
   - Si `localStorage` lanza `QuotaExceededError`, `SecurityError` (cookies bloqueadas) o contiene JSON corrupto, `LocalStorageProgressStore` captura la excepción, respalda el estado en un `Map` en memoria durante la sesión y reinicializa la estructura con `schemaVersion: 1` sin romper la aplicación.
2. **Accesibilidad (WCAG 2.1 Nivel AA):**
   - Cada `Hotspot` en `HotspotLayerComponent` y cada control en el Simulador H-E2 es un `<button type="button">` nativo con foco visible (`:focus-visible` con contorno de alto contraste `3px solid #FFCC00`), navegable con `Tab` y activable con `Enter` o `Espacio`.
   - `TourTooltipComponent` gestiona el foco de forma accesible y anuncia cambios de paso y mensajes de error/éxito mediante regiones `aria-live="polite"` y `aria-live="assertive"`.
   - Si el sistema operativo reporta `prefers-reduced-motion: reduce`, se desactivan los pulsos infinitos (`pulse`) y las transiciones de scroll pasan a ser instantáneas.
3. **Diseño Responsive Mobile First en 3 breakpoints (`CA-02`):**
   - **Móvil prioritario (`320px – 767px`, foco `320–430px` vertical):** el simulador/captura ocupa el ancho útil sin bisel de teléfono dentro de otro teléfono; el `TourTooltipComponent` se acopla como tarjeta inferior o superior (*bottom/top sheet*) leyendo `visualViewport` para evitar solapar botones resaltados o quedar cubierto por el teclado virtual; áreas táctiles ≥ `44–48 px`.
   - **Tablet (`768px – 1023px`):** el marco de teléfono (`PhoneFrameComponent`) muestra carcasa y se centra con tooltip flotante direccional.
   - **Escritorio (`≥ 1024px`):** layout de dos columnas: a la izquierda el índice de procedimientos o controles de escenario del simulador; en el centro el marco de teléfono (`max-scale: 1.3×`); a la derecha el panel contextual y el comparador *"Ver captura original del PDF"*.

---

## 15. Alojamiento y Estrategia de Despliegue

### 15.1 Verificación actualizada de condiciones legales y técnicas (consulta: 2026-11-23 / 2026-11-24)

Se verificaron directamente los documentos oficiales de Vercel (`https://vercel.com/legal/terms`, actualizado el 19 de octubre de 2026; `https://vercel.com/docs/plans/hobby`; `https://vercel.com/docs/plans/pro-plan`) y de Cloudflare (`https://www.cloudflare.com/terms/`, actualizado el 12 de septiembre de 2025; `https://developers.cloudflare.com/pages/platform/limits/`; `https://developers.cloudflare.com/workers/static-assets/` y `https://developers.cloudflare.com/workers/platform/pricing/`):

| Criterio verificado | **Vercel Hobby (Gratuito)** | **Vercel Pro (Pago)** | **Cloudflare Free (Workers Static Assets / Pages)** |
|---|---|---|---|
| **Uso comercial / empresarial (capacitación de Taxitel)** | ❌ **Prohibido expresamente** (Cláusula 4 de Terms of Service: *"You shall only use the Services under a Hobby plan for your personal or non-commercial use. We reserve the right to disable or remove any Project... without notice"*). | ✅ **Permitido** (diseñado para empresas y equipos comerciales). | ✅ **Permitido en el plan Free** (Sección 2.6 del Self-Serve Subscription Agreement no prohíbe uso comercial; solo prohíbe en la cláusula 2.2.1(h) recolectar tarjetas de crédito en propiedades con Free Services, lo cual Taxitel Capacitación no hace). |
| **Privacidad de contenidos e IA** | ⚠️ **Riesgo legal adicional verificado:** los Terms of Service de Vercel establecen que en el plan **Hobby** (o trial Pro) el usuario autoriza a Vercel a usar su contenido para entrenar modelos de IA (*"Model Training"*). | ✅ *Model Training* desactivado por defecto en planes Pro pagos. | ✅ Cloudflare no entrena modelos con los activos estáticos del usuario en el plan Free. |
| **Costo mensual** | \$0 (no utilizable para Taxitel) | **\$20 USD / mes** (tarifa base de plataforma que incluye 1 asiento con permiso de despliegue y \$20 de crédito mensual; asientos `Viewer` ilimitados gratis). | **\$0 USD / mes** para sitios estáticos. |
| **Tráfico y solicitudes de archivos estáticos** | 100 GB / mes, 1 000 000 req CDN | Flat Rate CDN incluido: 1 TB de transferencia y 1 000 000 req CDN / mes | **Solicitudes a activos estáticos gratuitas e ilimitadas** (*"Requests to static assets are free and unlimited"*). |
| **Límites de compilación y archivos** | 100 despliegues/día, máx. 100 MB/archivo | Límites ampliados bajo demanda | 500 compilaciones/mes, 1 concurrente (timeout 20 min), hasta **20 000 archivos** por sitio y **25 MiB** por archivo individual (nuestra app completa pesa < 10 MB y tiene < 150 archivos). |
| **Enrutamiento SPA para Angular** | `rewrites` a `/index.html` en `vercel.json` | Igual que Hobby | Nativo con `not_found_handling = "single-page-application"` en `wrangler.jsonc`. |

### 15.2 Decisión definitiva de alojamiento (`DA-02`)

1. **Plataforma seleccionada:** **Cloudflare (plan Free)** utilizando **Cloudflare Workers Static Assets** (o **Cloudflare Pages**, ambos compatibles con la misma salida `dist/taxitel-capacitacion/browser`).
2. **Motivo técnico, económico y legal:** cumple el objetivo de **costo \$0** sin violar términos de servicio comerciales y evita la cláusula de entrenamiento de IA del plan Hobby de Vercel.
3. **Alternativa aprobada si el responsable técnico prefiere Vercel:** únicamente **Vercel Pro** (\$20 USD/mes). **Vercel Hobby queda prohibido definitivamente para este proyecto.**
4. **Regla de ejecución y control de acceso:** ningún despliegue se ejecutará hasta que el responsable técnico lo ordene expresamente y autorice `DA-03`/`DA-26`. Antes de compartir cualquier URL externa con las capturas originales, es **requisito obligatorio** activar **Cloudflare Access (Zero Trust)** (o autenticación equivalente) delante del sitio desplegado (§14.1).

### 15.3 Configuración lista para despliegue estático (`wrangler.jsonc`)

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "taxitel-capacitacion",
  "compatibility_date": "2026-11-24",
  "assets": {
    "directory": "./dist/taxitel-capacitacion/browser",
    "not_found_handling": "single-page-application"
  }
}
```

---

## 16. Registro de Riesgos Consolidado (`R1` a `R14`)

| ID | Riesgo identificado | Probabilidad / Impacto | Mitigación arquitectónica aplicada en v2.1 |
|---|---|---|---|
| **R1** | Suspensión de cuenta o incumplimiento legal por usar Vercel Hobby en un proyecto empresarial de Taxitel. | Alta / Alto | Descarte definitivo de Vercel Hobby; selección de Cloudflare Free o Vercel Pro (§15.1–15.2, `DA-02`). |
| **R2** | Exposición pública de datos reales (nombres de conductor/cliente, placa `1DD-EDD`, foto) contenidos en las capturas originales del Modo Capacitación (`public/content/parte1..4/img/*.webp`). | Media / Alto | **Cloudflare Access (Zero Trust)** o autenticación equivalente como **requisito obligatorio** antes de compartir cualquier URL externa; `robots.txt` y meta `noindex` solo como medidas complementarias anti-indexación (no como control de acceso); exclusión de `content-source/` en `dist/`; repositorio Git privado (`DA-08`); flag de anonimización en el simulador y bloqueo de despliegue hasta autorización expresa `DA-03`/`DA-26` (§14.1). |
| **R3** | Contaminación del bundle de producción de Angular con la licencia `AGPL-3.0-or-later` de `mupdf`. | Baja / Alto | Aislamiento físico de `mupdf` en `tools/pdf-extract/package.json` y verificación automática en `T8.3` de que `package.json` raíz y `dist/` no contengan `mupdf` (§6.3). |
| **R4** | Pixelado de capturas originales por su baja resolución nativa (`253–470 px` de ancho) en monitores de escritorio. | Alta / Medio | Enmarcado obligatorio en `PhoneFrameComponent` y límite estricto de ampliación `max-scale: 1.3×` (`RNF-03`, §7.4). |
| **R5** | Duplicación visual de recuadros rojos sobre capturas que ya traen marcas rojas incrustadas en sus píxeles (`H2`). | Confirmado / Medio | Propiedad `annotationsBaked: boolean` verificada por imagen (§7.2); uso de `pulse-halo` o `badge-only` cuando `annotationsBaked === true` (§7.4, `DA-06`). |
| **R6** | Falla de extracción en las 5 páginas aplanadas (`P2·4`, `P3·2–5`) o en la imagen con parche superpuesto (`P3·10`). | Confirmado / Medio | Pipeline mixto en `extract.mjs`: `embedded` para objetos independientes, `crop` con coordenadas fijas para `P3·2–5` y `composite` con `sharp` para `P3·10` (§7.2–7.3). |
| **R7** | Repetición tediosa para el conductor de las páginas duplicadas entre PARTE 3 (`P3·14–20`) y PARTE 4 / PARTE 2. | Confirmado / Medio | Deduplicación pedagógica y binaria: Módulo 3 cubre `P3·1–13`, Módulo 4 cubre `P4·1–6` (`≡ P3·14–19`) con referencia cruzada explícita (§3.2, `DA-17`). |
| **R8** | Presentar al conductor inferencias o vacíos de los PDF (`RV-01` a `RV-11`) como si fueran reglas oficiales de Taxitel. | Media / Alto | Clasificación `DOC/INF/PEN` en cada transición y aparición automática de `UnconfirmedBehaviorBannerComponent` en el simulador (§12.2, §13.5). |
| **R9** | Conflicto al ejecutar `ng new` por los archivos temporales `package.json` y `node_modules/` existentes hoy en la raíz del workspace. | Confirmado / Alto | Tarea obligatoria `T0.2` que limpia la raíz y traslada `mupdf` a `tools/pdf-extract/` antes de invocar `@angular/cli@22.3.0` (`DA-12`). |
| **R10** | Incompatibilidad de versión de TypeScript al instalar Angular 22.3 (ya que `typescript@latest` en npm es `7.0.2`). | Confirmado / Medio | Fijar explícitamente `"typescript": "~6.0.0"` (`>=6.0 <6.1`) en `package.json` según `peerDependencies` de `@angular/compiler-cli@22.3.0` (§6.1). |
| **R11** | Desalineación del spotlight o tooltip del *Interactive Product Tour* al redimensionar ventana o hacer scroll en móvil. | Media / Medio | Uso de `ResizeObserver` + recalculo en `requestAnimationFrame` + acoplamiento como *bottom sheet* en pantallas `< 768px` (§9.4). |
| **R12** | Pérdida de progreso del conductor por limpieza de `localStorage` o cambio de dispositivo. | Media / Bajo | Aceptado para el MVP de autoaprendizaje (`DA-05`); mitigado con interfaz `ProgressStore` lista para conectar un backend en v2 (§6.4). |
| **R13** | Bloqueo del conductor en un paso `PRACTICO` o `CONDICIONAL` si no logra encontrar el control solicitado. | Media / Medio | Todo paso práctico incluye retroalimentación de error con pista visual pulsante y botón `Omitir práctica` (`allowSkip: true`, §9.4). |
| **R14** | Confusión del conductor creyendo que al pulsar `A50`, `⚠` o `RECARGAR` en el simulador está ejecutando una operación real. | Baja / Alto | Insignia permanente `"MODO SIMULACIÓN DE PRÁCTICA — SIN CONEXIÓN REAL"` en el marco del simulador y confirmación explícita en cada diálogo (§14.2). |

---

## 17. Plan de Implementación (9 Fases, 34 Tareas y 9 Puertas)

### 17.1 Reglas contractuales para el implementador

1. **Secuencia estricta:** ejecuta las fases `Fase 0` a `Fase 8` en orden. **Detente en cada Puerta de Validación (`P0` a `P8`)**, actualiza `docs/PROGRESO.md` y espera la validación antes de iniciar la siguiente fase (salvo que el responsable técnico autorice explícitamente ejecutar varias fases seguidas).
2. **Cero invención arquitectónica:** usa exactamente las rutas de archivos de **§11**, los contratos TypeScript de **§10.2**, los 31 estados y 70 transiciones de **§13** y las 60 reglas de **§12**.
3. **Estándar de código:** Angular `~22.3.0`, TypeScript `~6.0.0` (`strict: true`), Zoneless (`provideZonelessChangeDetection()`), componentes `standalone` con `ChangeDetectionStrategy.OnPush`, Signals (`input`, `output`, `signal`, `computed`), sintaxis `@if`/`@for`/`@switch` y pruebas unitarias con **Vitest**.

### 17.2 Especificación detallada de las 34 tareas

#### FASE 0 — Preparación del Entorno y Limpieza del Workspace *(Requiere autorización del responsable técnico)*

| Campo | **Tarea `T0.1` — Verificación del entorno base** | **Tarea `T0.2` — Limpieza de raíz y traslado de herramientas PDF** | **Tarea `T0.3` — Creación del proyecto Angular 22.3.0** | **Tarea `T0.4` — Inicialización de Git y configuración base** |
|---|---|---|---|---|
| **Objetivo** | Comprobar que Node, npm y Git cumplen los requisitos de §6.1. | Dejar la raíz de `APLICATIVO/` limpia para `ng new`, aislando `mupdf` y `sharp` en `tools/pdf-extract/`. | Generar el esqueleto Angular 22.3.0 Zoneless + SCSS + Vitest en la raíz. | Inicializar repositorio Git con `.gitignore` seguro y realizar el commit base. |
| **Archivos a crear / modificar** | `docs/PROGRESO.md` (registro de salida). | Crear `tools/pdf-extract/package.json`; mover `docs/scratch/*.mjs` a `tools/pdf-extract/`; eliminar `package.json`, `package-lock.json`, `node_modules/` de la raíz y `docs/scratch/extract-pdf.js`. | `angular.json`, `package.json`, `tsconfig*.json`, `src/main.ts`, `src/index.html`, `src/styles.scss`, `src/app/app.config.ts`, `src/app/app.routes.ts`, `src/app/app.component.ts`, `public/robots.txt`. | `.gitignore`, `README.md`, `wrangler.jsonc`. |
| **Responsabilidad** | Verificación de solo lectura de versiones instaladas. | Aislar la dependencia `AGPL-3.0` (`mupdf`) fuera del proyecto Angular e instalar `sharp` (`Apache-2.0`) en `tools/pdf-extract/`. | Ejecutar `npx @angular/cli@22.3.0 new taxitel-capacitacion --directory . --style=scss --ssr=false --routing --zoneless` (o configurar `provideZonelessChangeDetection()`). | Configurar exclusiones (`node_modules/`, `dist/`, `docs/scratch/`, `content-source/pdf/`, `tools/pdf-extract/node_modules/`) y crear commit inicial. |
| **Ubicación de la lógica** | Scripts de consola. | `tools/pdf-extract/`. | Raíz de `APLICATIVO/` y `src/app/`. | `.gitignore` y `.git/`. |
| **Dependencias** | Autorización de inicio del responsable técnico. | `T0.1`. | `T0.2`. | `T0.3`. |
| **Comportamiento esperado** | Node `24.17.0`, npm `11.13.0`, Git `2.55.x`. | `npm --prefix tools/pdf-extract test` carga `mupdf` y `sharp` sin que exista `node_modules` en la raíz. | `npm run build` compila en `dist/taxitel-capacitacion/browser/` y `npm test -- --watch=false` pasa en verde. | `git status` limpio; ni `node_modules` ni archivos temporales aparecen sin ignorar. |
| **Pruebas** | `node -v && npm -v && git --version`. | Script de humo `node tools/pdf-extract/check-tools.mjs`. | `npm test -- --watch=false` y `npm run build`. | `git status` y `git log -n 1`. |
| **Criterios de aceptación** | Versiones coinciden con §6.1. | Cero archivos de npm en la raíz antes de `T0.3`; `pdf-parse` eliminado. | `package.json` raíz tiene `@angular/core: ~22.3.0`, `typescript: ~6.0.0`, sin `mupdf` ni `zone.js`. | Commit inicial creado localmente (no hacer `git push` sin orden expresa). |
| **Condición para continuar** | Pasa a `T0.2`. | Pasa a `T0.3`. | Pasa a `T0.4`. | **🚧 Puerta `P0`:** entorno Angular 22.3 compilando y testeando en limpio. |

#### FASE 1 — Estructura Base, Modelos, Servicios Core y Shell de Navegación

| Campo | **Tarea `T1.1` — Contratos TypeScript (`core/models/`)** | **Tarea `T1.2` — `ContentService` y caché HTTP** | **Tarea `T1.3` — `ProgressService` y `LocalStorageProgressStore`** | **Tarea `T1.4` — Tokens SCSS, `ShellComponent`, `HomeComponent` y `ModuleListComponent`** |
|---|---|---|---|---|
| **Objetivo** | Implementar los 16 contratos e interfaces de §10.2. | Implementar el servicio de carga y caché en memoria de JSON estáticos. | Implementar la persistencia de progreso con tolerancia a fallos detrás de `ProgressStore`. | Construir el layout global, sistema de diseño SCSS, portada y catálogo de módulos/misiones. |
| **Archivos a crear / modificar** | 10 archivos en `src/app/core/models/*.model.ts` + `index.ts` + `models.spec.ts`. | `src/app/core/services/content.service.ts` + `content.service.spec.ts` + `public/content/modules.json` (estructura base). | `src/app/core/services/progress.service.ts` + `progress.service.spec.ts`. | `src/styles/_tokens.scss`, `src/styles/_mixins.scss`, `src/app/layout/shell/*`, `src/app/features/home/*`, `src/app/features/module-list/*`, `src/app/app.routes.ts`. |
| **Responsabilidad** | Definir todos los tipos de datos sin `any`. | Proveer `getModules()`, `getModule(id)`, `getSimulatorTours()` y `getSimulationSeedData()` con caché por sesión. | Gestionar `UserProgressState` con Signals, `markStepCompleted`, `markStepSkipped`, `markTourCompleted`, `setTheme`, `reset`. | Navegación entre Inicio (`/`), Catálogo (`/modulos`), Capacitación (`/capacitacion/:moduleId/paso/:stepIndex`) y Exploración (`/exploracion`). |
| **Ubicación de la lógica** | `src/app/core/models/`. | `src/app/core/services/content.service.ts`. | `src/app/core/services/progress.service.ts`. | `src/app/layout/` y `src/app/features/home|module-list/`. |
| **Dependencias** | Puerta `P0`. | `T1.1`. | `T1.1`. | `T1.2`, `T1.3`. |
| **Comportamiento esperado** | Compilación estricta sin errores. | Una segunda llamada al mismo `moduleId` no dispara nueva petición HTTP. | Persiste bajo `taxitel.progress.v1`; si `localStorage` está corrupto o bloqueado, usa fallback en memoria sin lanzar error. | Navegación fluida, responsive en `360px`, `768px` y `1280px`, mostrando avance por módulo. |
| **Pruebas** | Test de validación de tipos en `models.spec.ts`. | Tests unitarios con `provideHttpClientTesting()` (éxito, caché y error 404). | Tests unitarios de carga, guardado, corrupción de JSON, `QuotaExceededError` y `reset()`. | Tests de enrutamiento y renderizado de tarjetas de módulos. |
| **Criterios de aceptación** | 16 modelos implementados idénticos a §10.2. | 100 % tests de `ContentService` en verde. | Ningún otro archivo del proyecto toca `window.localStorage`. | Rutas operativas con *lazy loading* y `CLS = 0`. |
| **Condición para continuar** | Pasa a `T1.2`. | Pasa a `T1.3`. | Pasa a `T1.4`. | **🚧 Puerta `P1`:** núcleo `core/` y navegación base verificados con tests en verde. |

#### FASE 2 — Pipeline de Extracción, Recorte, Optimización y Manifiesto de los 4 PDF

| Campo | **Tarea `T2.1` — Copia controlada de fuentes y `verify.mjs`** | **Tarea `T2.2` — Script `extract.mjs` (extracción, composición y recorte)** | **Tarea `T2.3` — Script `optimize.mjs` y hoja `review/index.html`** | **Tarea `T2.4` — Validador `validate-content.mjs`** |
|---|---|---|---|---|
| **Objetivo** | Asegurar el acceso reproducible a los 4 PDF y verificar sus hashes SHA-256 de §2.1. | Extraer las maestras PNG en `content-source/parte1..4/masters/` y generar `content-source/manifest.json`. | Generar las imágenes `.webp` en `public/content/parte1..4/img/` y la hoja HTML de revisión visual. | Crear el validador automático de integridad entre `manifest.json`, archivos `.webp` y archivos `module.json`. |
| **Archivos a crear / modificar** | `tools/pdf-extract/verify.mjs`, `content-source/pdf/` (o referencia local verificada). | `tools/pdf-extract/extract.mjs`, `content-source/manifest.json`, `content-source/parte1..4/masters/*.png`. | `tools/pdf-extract/optimize.mjs`, `public/content/parte1..4/img/*.webp`, `content-source/review/index.html`. | `tools/pdf-extract/validate-content.mjs`. |
| **Responsabilidad** | Comprobar los 4 hashes SHA-256 de §2.1 antes de cualquier extracción. | Implementar los pasos 2 a 7 de §7.3 (`embedded`, `composite` para `P3·10`, `crop` para `P3·2–5`, `duplicateOf` para los 12 duplicados). | Convertir maestras a WebP (< 200 KB; < 300 KB en compuestas) y generar tabla comparativa visual página PDF vs. captura. | Validar esquema JSON, existencia de cada `src`, dimensiones `width`/`height` reales, `rect` en `[0, 100]` y referencias `RN-01..RN-60`. |
| **Ubicación de la lógica** | `tools/pdf-extract/verify.mjs`. | `tools/pdf-extract/extract.mjs`. | `tools/pdf-extract/optimize.mjs`. | `tools/pdf-extract/validate-content.mjs`. |
| **Dependencias** | Puerta `P1`. | `T2.1`. | `T2.2`. | `T2.3`. |
| **Comportamiento esperado** | Falla inmediatamente si algún PDF fue alterado. | Dos ejecuciones seguidas producen exactamente los mismos hashes SHA-256 de maestras. | Todas las imágenes `.webp` existen, respetan el presupuesto de peso y tienen su par en `manifest.json`. | El script devuelve código `0` solo cuando todos los JSON e imágenes son consistentes. |
| **Pruebas** | Ejecución de `node tools/pdf-extract/verify.mjs --sources-only`. | Doble ejecución de `extract.mjs` + verificación de determinismo de hashes. | Ejecución de `node tools/pdf-extract/verify.mjs --all`. | Ejecución de `node tools/pdf-extract/validate-content.mjs` (incluyendo test con dato inválido). |
| **Criterios de aceptación** | 4 PDF verificados. | 100 % de las capturas de §7.2 extraídas/recortadas con su `annotationsBaked` registrado. | Hoja `content-source/review/index.html` generada y verificable en navegador. | Validador integrado como script `npm run validate:content`. |
| **Condición para continuar** | Pasa a `T2.2`. | Pasa a `T2.3`. | Pasa a `T2.4`. | **🚧 Puerta `P2`:** pipeline de imágenes y manifiesto SHA-256 completados y auditados. |

#### FASE 3 — Motor Visual de Capturas (`engine/`) y Motor Reutilizable *Interactive Product Tour* (`tour/`)

| Campo | **Tarea `T3.1` — `PhoneFrameComponent`, `ScreenCaptureComponent`, `HighlightOverlayComponent`, `HotspotLayerComponent`** | **Tarea `T3.2` — `TourTargetResolverService` y `TourActionHandlerService`** | **Tarea `T3.3` — `TourEngineService`** | **Tarea `T3.4` — `TourOverlayComponent`, `TourTooltipComponent` y `TourProgressComponent`** |
|---|---|---|---|---|
| **Objetivo** | Construir el motor visual compartido `src/app/engine/` (§9.2). | Construir la resolución de objetivos (`capture-rect` y `dom-selector`) con `ResizeObserver` y auto-scroll, y el validador de acciones/condiciones. | Implementar la máquina de estados del recorrido guiado (`EXPLICATIVO`, `PRACTICO`, `CONDICIONAL`). | Construir la interfaz visual del recorrido estilo Canva (máscara spotlight SVG, tooltip con anticolisión y barra de progreso). |
| **Archivos a crear / modificar** | `src/app/engine/phone-frame/*`, `screen-capture/*`, `highlight-overlay/*`, `hotspot-layer/*` (+ specs). | `src/app/tour/tour-target-resolver.service.ts`, `tour-action-handler.service.ts` (+ specs). | `src/app/tour/tour-engine.service.ts` (+ spec). | `src/app/tour/tour-overlay/*`, `tour-tooltip/*`, `tour-progress/*` (+ specs). |
| **Responsabilidad** | Renderizar capturas con `max-scale: 1.3×`, superponer highlights respetando `annotationsBaked` y emitir eventos de hotspots accesibles. | Medir `DOMRect` en tiempo real, ejecutar `scrollIntoView` si el objetivo queda fuera de vista y evaluar predicados `TourCondition`. | Controlar `start`, `next`, `prev`, `skipStep`, `goToStep`, `restart`, `finish`, bloqueo en pasos prácticos y conteo de intentos fallidos. | Oscurecer el fondo dejando libre el objetivo, posicionar el tooltip sin salir del viewport (o como *bottom sheet* en móvil) y gestionar teclado/foco ARIA. |
| **Ubicación de la lógica** | `src/app/engine/`. | `src/app/tour/`. | `src/app/tour/tour-engine.service.ts`. | `src/app/tour/tour-*`. |
| **Dependencias** | Puerta `P2`. | `T3.1`. | `T3.2`. | `T3.3`. |
| **Comportamiento esperado** | Al redimensionar el contenedor, highlights y hotspots mantienen alineación porcentual exacta; `annotationsBaked: true` usa `pulse-halo`. | Resuelve tanto coordenadas `%` sobre una captura como `[data-tour-id]` sobre un botón DOM. | Avanza con `Siguiente` en `EXPLICATIVO`; exige acción válida (o `Omitir`) en `PRACTICO` y `CONDICIONAL`; muestra error claro al fallar. | El spotlight permite hacer clic en el botón interno; un clic en la zona oscura exterior muestra pista de ayuda. |
| **Pruebas** | Tests unitarios de cálculo de estilos `%`, emisión de clic y teclado (`Enter`/`Space`). | Tests unitarios de conversión `% → px`, auto-scroll y operadores `eq`, `gte`, `contains`. | Tests unitarios de las 3 modalidades de paso, bloqueo/desbloqueo, omisión y reinicio. | Tests de posicionamiento del tooltip (4 direcciones + fallback móvil) y atributos ARIA. |
| **Criterios de aceptación** | Cero desalineación en los 3 breakpoints. | `tour/` no contiene ninguna importación de `features/` ni reglas de Taxitel. | 100 % de cobertura de ramas en `TourEngineService`. | Experiencia visual fluida, accesible por teclado y respetuosa de `prefers-reduced-motion`. |
| **Condición para continuar** | Pasa a `T3.2`. | Pasa a `T3.3`. | Pasa a `T3.4`. | **🚧 Puerta `P3`:** motores `engine/` y `tour/` verificados con pruebas unitarias en verde. |

#### FASE 4 — Modo Capacitación e Integración del Contenido de PARTE 1 y PARTE 2

| Campo | **Tarea `T4.1` — `TrainingPlayerComponent`, `CaptureStageComponent` y `ProcedureIndexComponent`** | **Tarea `T4.2` — Contenido JSON completo del Módulo 1 (`PARTE 1`, 12 pasos)** | **Tarea `T4.3` — Contenido JSON completo del Módulo 2 (`PARTE 2`, 11 pasos)** |
|---|---|---|---|
| **Objetivo** | Construir el reproductor del Modo Capacitación integrando `engine/` y `tour/`. | Redactar y calibrar `public/content/parte1/module.json` cubriendo las 13 páginas de `PARTE_1.pdf`. | Redactar y calibrar `public/content/parte2/module.json` cubriendo las 12 páginas de `Parte_2_ok.pdf`. |
| **Archivos a crear / modificar** | `src/app/features/training/training-player/*`, `capture-stage/*`, `procedure-index/*` (+ specs). | `public/content/parte1/module.json`, actualización de `public/content/modules.json`. | `public/content/parte2/module.json`, actualización de `public/content/modules.json`. |
| **Responsabilidad** | Sincronizar URL `/capacitacion/:moduleId/paso/:stepIndex` ↔ `TourEngineService`, mostrar 1–3 capturas en `CaptureStageComponent`, gestionar el índice lateral (regla `DA-09`) y guardar progreso. | Configurar los 6 procedimientos y 12 pasos de PARTE 1 (con `P1·13` reordenada tras `P1·10` según `DA-07`), coordenadas `rect` reales sobre las capturas `.webp` y pasos prácticos en botones clave (`Conductor`, `⇄`, `Disponible`, `Servicio de Calle`, `Iniciar servicio`, `FINALIZAR`, `COMPLETAR SERVICIO`, `Sí, finalizar`, `💬`, `⚠`). | Configurar los 5 procedimientos y 11 pasos de PARTE 2 (lista de viajes, lámina de las 2 distancias `P2·4`, negociación `−/+` y `ACEPTAR` en `Datos del servicio`, espera de cliente `P2·6`, `EN SITIO`, `A50`, `Chat Base`, `Información / Cancelar viaje`, `INICIAR SERVICIO` y `FINALIZAR`). |
| **Ubicación de la lógica** | `src/app/features/training/`. | `public/content/parte1/module.json`. | `public/content/parte2/module.json`. |
| **Dependencias** | Puerta `P3`. | `T4.1`. | `T4.2`. |
| **Comportamiento esperado** | Recargar la página conserva el paso activo; completar el último paso marca el módulo como `completed` y habilita revisión libre. | Los 12 pasos de PARTE 1 se recorren de principio a fin con resaltados perfectamente alineados y citas `PARTE_1.pdf, pág. N`. | Los 11 pasos de PARTE 2 se recorren de principio a fin con resaltados alineados y citas `Parte_2_ok.pdf, pág. N`. |
| **Pruebas** | Tests unitarios del player (sincronización de ruta, salto a paso visitado vs. bloqueado, finalización). | `npm run validate:content` + recorrido completo en pruebas de integración del player. | `npm run validate:content` + recorrido completo en pruebas de integración del player. |
| **Criterios de aceptación** | Ningún texto pedagógico está codificado en componentes `.ts`/`.html`. | 13/13 páginas de PARTE 1 trazadas; clasificación `DOC/INF/PEN` respetada. | 12/12 páginas de PARTE 2 trazadas; regla de las 2 distancias (`RN-10`) destacada. |
| **Condición para continuar** | Pasa a `T4.2`. | Pasa a `T4.3`. | **🚧 Puerta `P4`:** Modo Capacitación funcional con PARTES 1 y 2 completas y validadas. |

#### FASE 5 — Contenido de PARTE 3 y PARTE 4 en Modo Capacitación

| Campo | **Tarea `T5.1` — Contenido JSON del Módulo 3 (`PARTE 3`, Menú Hamburguesa, 12 pasos)** | **Tarea `T5.2` — Contenido JSON del Módulo 4 (`PARTE 4` ≡ `P3·14–19`, Vales Corporativos, 6 pasos)** | **Tarea `T5.3` — Verificación integral de los 4 módulos en Modo Capacitación** |
|---|---|---|---|
| **Objetivo** | Redactar y calibrar `public/content/parte3/module.json` cubriendo `P3·1–13` y registrando la referencia de deduplicación de `P3·14–20`. | Redactar y calibrar `public/content/parte4/module.json` cubriendo `P4·1–6` (`duplicateSources: P3·14–19`). | Validar extremo a extremo los 41 pasos de los 4 módulos y su persistencia de progreso. |
| **Archivos a crear / modificar** | `public/content/parte3/module.json`, `public/content/modules.json`. | `public/content/parte4/module.json`, `public/content/modules.json`. | `src/app/features/training/training-all-modules.spec.ts`. |
| **Responsabilidad** | Configurar los 5 procedimientos y 12 pasos de PARTE 3 (`☰`, `Perfil`, `Historial` con `Sólo Vales` y calendario, `Llegadas` AQP, `Informes` → `Claves` y `Normas de Conducta`, `Pagos y recargas` → `Cobrar vales`, lógica del 2 % / 50 viajes en 7 días, `Recarga exitosa` y cambio `Modo Nocturno` ↔ `Modo Claro`). | Configurar los **3 procedimientos** y 6 pasos de PARTE 4 (1. Oferta amarilla de vale vs. `Rechazar` → `NO DISPONIBLE`; 2. Ejecución `EN SITIO` → `INICIAR` → `FINALIZAR`; 3. Alerta de falta de empresa, llenado de `Vales digitales Taxitel` con reglas de `Nota adicional` —1 sol / 3 min espera, carga, mensajería, peaje/playa/aeropuerto—, calificación 5★, `Editar Vale` y `COMPLETAR SERVICIO`), completando el total de `6 + 5 + 5 + 3 = 19 procedimientos` y `41 pasos`. | Probar automáticamente que los 4 módulos cargan, que sus 19 procedimientos y 41 pasos tienen imágenes y coordenadas válidas y que las 51 páginas de los 4 PDF están cubiertas. |
| **Ubicación de la lógica** | `public/content/parte3/module.json`. | `public/content/parte4/module.json`. | Suite de pruebas e integridad de contenido. |
| **Dependencias** | Puerta `P4`. | `T5.1`. | `T5.2`. |
| **Comportamiento esperado** | Los recortes de `P3·2–5` y la imagen compuesta de `P3·10` se visualizan nítidos y con hotspots precisos; se explican con transparencia las discrepancias `C1` (claves) y `C2` (contador 50 viajes). | El módulo de Vales Corporativos guía paso a paso cada campo del formulario y enlaza directamente con la práctica en el simulador. | `npm run validate:content` y `npm test` pasan al 100 % sin advertencias. |
| **Pruebas** | `npm run validate:content`. | `npm run validate:content`. | Test automatizado que recorre los 41 pasos de `parte1..parte4` verificando carga, hotspots y completitud de las 51 páginas. |
| **Criterios de aceptación** | 20/20 páginas de PARTE 3 trazadas (`1–13` como pasos propios; `14–20` con enlace cruzado trazable). | 6/6 páginas de PARTE 4 (`y P3·14–19`) trazadas con todas las reglas `RN-50` a `RN-60`. | Los 4 módulos aparecen como `published` en `/modulos` y pueden completarse y repetirse. |
| **Condición para continuar** | Pasa a `T5.2`. | Pasa a `T5.3`. | **🚧 Puerta `P5`:** Modo Capacitación 100 % terminado para las 4 partes (51 páginas). |

#### FASE 6 — Núcleo del Modo Exploración: Máquina de Estados (`S01`–`S31`, `TR-01`–`TR-70`) y `SimulationEngineService`

| Campo | **Tarea `T6.1` — Datos semilla `seed-data.json` y `SimulationRules`** | **Tarea `T6.2` — Catálogo `transitions.catalog.ts` y `StateMachine` pura** | **Tarea `T6.3` — `SimulationEngineService` y escenarios iniciales** |
|---|---|---|---|
| **Objetivo** | Crear los datos semilla literales de los PDF y las funciones puras de validación y cálculo (`SimulationRules`). | Implementar la máquina de estados pura con los **31 estados (`S01`–`S31`)** y las **70 transiciones (`TR-01`–`TR-70`)** de §13. | Envolver la máquina de estados en el servicio reactivo con Signals y conectar las notificaciones a `TourActionHandlerService`. |
| **Archivos a crear / modificar** | `public/content/simulation/seed-data.json`, `src/app/features/exploration/services/simulation-rules.ts` (+ spec). | `src/app/features/exploration/services/transitions.catalog.ts`, `state-machine.ts` (+ spec). | `src/app/features/exploration/services/simulation-engine.service.ts` (+ spec). |
| **Responsabilidad** | Proveer las ofertas de Arequipa, vuelos AQP, 11 claves, 11 zonas, normas, vales de `KOMATSU MITSUI`, y validar cotización `−/+`, formulario de vales (`RN-55`–`RN-57`) y suma de recargas (`RN-40`–`RN-42`). | Evaluar cualquier par `(SimulationState, SimulationAction)`, aplicar guardas, retornar el nuevo `SimulationState` inmutable y adjuntar la metadata `DOC/INF/PEN` y `SourceReference`. | Exponer Signals de estado activo, pantalla activa, overlay activo, tema claro/oscuro, historial de transiciones y cargador de escenarios (`scenario-calle`, `scenario-viaje-app`, `scenario-menu-recargas`, `scenario-vale-corporativo`). |
| **Ubicación de la lógica** | `features/exploration/services/simulation-rules.ts`. | `features/exploration/services/state-machine.ts`. | `features/exploration/services/simulation-engine.service.ts`. |
| **Dependencias** | Puerta `P5`. | `T6.1`. | `T6.2`. |
| **Comportamiento esperado** | Cálculos deterministas sin efectos secundarios. | Las 70 transiciones `TR-01` a `TR-70` se ejecutan exactamente como especifica la tabla de §13.4. | Cada `dispatch(action)` actualiza la Signal `state()`, registra `lastNotice` si la transición es `INF`/`PEN` y emite el evento al motor de tours. |
| **Pruebas** | Tests unitarios de cada regla (`RN-07`, `RN-40..42`, `RN-55..59`). | Suite exhaustiva en `state-machine.spec.ts` que prueba las **70 transiciones (`TR-01` a `TR-70`)** una por una, incluyendo guardas fallidas (ej. `TR-38` sin empresa). | Tests unitarios de `SimulationEngineService` (escenarios, `dispatch`, `reset` y puente con `TourActionHandlerService`). |
| **Criterios de aceptación** | 100 % tests de reglas en verde. | Los 31 estados son alcanzables y las 70 transiciones pasan sus pruebas unitarias. | Cero lógica de negocio dispersa fuera de `state-machine.ts` y `simulation-rules.ts`. |
| **Condición para continuar** | Pasa a `T6.2`. | Pasa a `T6.3`. | **🚧 Puerta `P6`:** motor lógico del Simulador (31 estados y 70 transiciones) probado al 100 % en seco. |

#### FASE 7 — Pantallas, Formularios, Diálogos del Simulador H-E2 y Tours Guiados sobre el Simulador

| Campo | **Tarea `T7.1` — `ExplorerShellComponent`, `ScreenRendererComponent` y `UnconfirmedBehaviorBannerComponent`** | **Tarea `T7.2` — Pantallas operativas y de viaje (`S01`–`S13`, `S18`) + 4 Diálogos modales (`S28`–`S31`)** | **Tarea `T7.3` — Pantallas de cierre y Formulario `Vales digitales Taxitel` (`S14`–`S17`)** | **Tarea `T7.4` — Menú Hamburguesa y sus 8 pantallas (`S19`–`S27`) + Switch Modo Nocturno/Claro** | **Tarea `T7.5` — Configuración de las 4 Misiones Interactivas (`simulator-tours.json`)** |
|---|---|---|---|---|---|
| **Objetivo** | Construir el contenedor del Modo Exploración, el despachador de pantallas, el comparador *"Ver captura original del PDF"* y el banner de transparencia `INF/PEN`. | Implementar los componentes de pantallas operativas, cotización, viaje activo, chat y los 4 diálogos modales. | Implementar las 3 variantes de cierre de servicio (`S14`, `S15`, `S17`) y el formulario interactivo `Vales digitales Taxitel` (`S16`). | Implementar el drawer del menú lateral (`S19`), `Perfil`, `Historial`, `Llegadas`, `Informes`, `Claves`, `Normas`, `Pagos y recargas`, `Cobrar vales` y el cambio dinámico de tema. | Configurar y probar los 4 recorridos guiados (`TourConfig` con alcance `'simulator-live'`) sobre el simulador. |
| **Archivos a crear / modificar** | `src/app/features/exploration/explorer-shell/*`, `screen-renderer/*`, `dialogs/unconfirmed-behavior-banner/*`. | `screens/android-home-screen/*`, `idle-status-screen/*`, `offers-list-screen/*`, `service-quote-screen/*`, `corporate-voucher-offer-screen/*`, `active-trip-screen/*`, `operator-chat-screen/*` y `dialogs/*-dialog/*`. | `screens/complete-service-screen/*`, `digital-voucher-form-screen/*` (+ specs). | `screens/menu/menu-lateral-drawer/*`, `profile-screen/*`, `history-screen/*`, `airport-arrivals-screen/*`, `reports-screen/*`, `recharges-screen/*` (+ specs). | `public/content/tours/simulator-tours.json` + tests de integración tour ↔ simulador. |
| **Responsabilidad** | Renderizar la vista activa de `SimulationEngineService` con enfoque **Mobile First** (sin bisel telefónico dentro de celular en `< 768px`), conmutar entre exploración libre y misión guiada, y mostrar la captura PDF de referencia. | Reproducir fielmente las pantallas de PARTES 1, 2 y 4 en diseño táctil (`44–48 px` mínimo, `0` overflow desde `320px`) con atributos `[data-tour-id]` y despachar `TR-01`..`TR-37`, `TR-45`..`TR-48`, `TR-69`..`TR-70`. | Permitir seleccionar empresa, añadir/quitar pasajeros y destinos con `+/✕` y validar `Nota adicional` (`RN-56`–`RN-57`) manteniendo visibilidad ante el teclado virtual móvil (`visualViewport`), puntuar 1–5★ y despachar `TR-38`..`TR-44`. | Permitir navegar por el menú lateral con áreas táctiles cómodas (`≥ 44px`), filtrar historial con `Sólo Vales` y fechas, buscar normas, marcar checkboxes en `Cobrar vales` (`Total seleccionado`), recargar `SALDO ACTUAL` y cambiar tema (`TR-49`..`TR-68`). | Definir 4 misiones con pasos `EXPLICATIVO`, `PRACTICO` y `CONDICIONAL` (Misión 1: Servicio de calle; Misión 2: Cotizar viaje de app; Misión 3: Cobrar vales y cambiar tema; Misión 4: Aceptar y llenar un vale corporativo). |
| **Ubicación de la lógica** | `features/exploration/explorer-shell` y `screen-renderer`. | `features/exploration/screens/` y `dialogs/`. | `features/exploration/screens/`. | `features/exploration/screens/menu/`. | `public/content/tours/simulator-tours.json`. |
| **Dependencias** | Puerta `P6`. | `T7.1`. | `T7.2`. | `T7.3`. | `T7.4`. |
| **Comportamiento esperado** | El usuario puede cambiar de escenario, ver la captura PDF original al lado y observar el banner `INF/PEN` cuando corresponde. | Todos los botones responden; rechazar un vale (`S08`) lleva a `NO DISPONIBLE` (`S02`); `−` y `+` ajustan el precio en vivo. | Si intenta completar vale en `S15` sin empresa, muestra la alerta amarilla/roja; al guardar preliminar en `S16`, `S17` muestra las iniciales, conteo de pasajeros/destinos y nota. | Al marcar vales en `S27` se suma el total; al pulsar `RECARGAR` → `ACEPTAR`, el `SALDO ACTUAL` en `S19` sube; al tocar `Desactivar Modo Nocturno`, todo el simulador pasa a tema claro. | El `TourEngineService` ilumina los controles vivos del simulador y desbloquea pasos condicionales automáticamente cuando el usuario completa el formulario o cambia de estado. |
| **Pruebas** | Tests de renderizado de `ScreenRendererComponent` para estados representativos. | Tests de componentes para cotización `−/+`, rechazo de vale y modales. | Tests del formulario de vales (agregar/quitar filas, validación de empresa y nota, calificación de estrellas). | Tests de `Cobrar vales` (suma de checkboxes y actualización de saldo), filtro `Sólo Vales` y switch de Modo Nocturno. | Test de integración que ejecuta las 4 misiones guiadas sobre el simulador de principio a fin. |
| **Criterios de aceptación** | Las 28 vistas tienen su componente y su `defaultReferenceCaptureId`. | Fidelidad visual con PARTES 1, 2 y 4; cero operaciones externas reales. | Formulario `Vales digitales Taxitel` 100 % interactivo y validado según `RN-53`–`RN-60`. | Menú hamburguesa y recargas 100 % interactivos según `RN-30`–`RN-49`. | Las 4 misiones se pueden completar y registran su avance en `ProgressService`. |
| **Condición para continuar** | Pasa a `T7.2`. | Pasa a `T7.3`. | Pasa a `T7.4`. | Pasa a `T7.5`. | **🚧 Puerta `P7`:** Modo Exploración (Simulador H-E2 + 4 Misiones guiadas) completo y probado. |

#### FASE 8 — Pruebas Integrales, Accesibilidad, Seguridad, Rendimiento y Preparación de Despliegue

| Campo | **Tarea `T8.1` — Auditoría automatizada de Accesibilidad y Responsive** | **Tarea `T8.2` — Auditoría de Seguridad, Privacidad y Aislamiento** | **Tarea `T8.3` — Auditoría de Licencias, Bundle y Rendimiento** | **Tarea `T8.4` — Verificación final de producción y cierre de `PROGRESO.md`** |
|---|---|---|---|---|
| **Objetivo** | Verificar cumplimiento de `RNF-05` (WCAG 2.1 AA, teclado, ARIA) y `RNF-06` (Mobile First en `320px`, `360px`, `390px`, `430px`, `768px`, `1280px`). | Verificar cumplimiento de `RNF-07`, `RNF-08` y §14 (cero llamadas externas, `noindex`, privacidad de capturas). | Verificar cumplimiento de `RNF-01`–`RNF-03` y §6.3 (ausencia de `mupdf` en `dist/`, pesos WebP y bundle size). | Ejecutar el build de producción completo, validar artefactos de despliegue (`wrangler.jsonc`) y dejar el proyecto listo para revisión del responsable técnico. |
| **Archivos a crear / modificar** | `src/app/a11y-responsive.spec.ts`. | `tools/pdf-extract/audit-security.mjs`. | `tools/pdf-extract/audit-bundle.mjs`. | `docs/PROGRESO.md`, `README.md`. |
| **Responsabilidad** | Comprobar que todos los hotspots y controles tienen `aria-label`, `≥ 44px` táctiles, foco visible, navegación por teclado y límite de escala `1.3×`. | Inspeccionar `dist/` y `src/` confirmando que: (1) no existan URLs externas activas, esquemas `tel:` ni credenciales; (2) `content-source/` y `tools/` jamás se copien a `dist/`; (3) `robots.txt` + meta `noindex` estén presentes como medidas anti-indexación complementarias; y (4) la documentación de despliegue exija **Cloudflare Access (Zero Trust)** o autenticación equivalente antes de compartir cualquier URL externa que sirva las capturas originales no anonimizadas (§14.1). | Comprobar que `package.json` raíz no dependa de `mupdf`, que ningún `.webp` supere el límite y que el bundle inicial sea `< 350 KB` comprimido. | Ejecutar en cadena `npm run validate:content`, `npm test -- --watch=false`, `npm run build` y los scripts de auditoría. |
| **Ubicación de la lógica** | Tests y scripts de verificación. | `tools/pdf-extract/audit-security.mjs`. | `tools/pdf-extract/audit-bundle.mjs`. | Raíz y `docs/PROGRESO.md`. |
| **Dependencias** | Puerta `P7`. | `T8.1`. | `T8.2`. | `T8.3`. |
| **Comportamiento esperado** | Cero violaciones de foco, etiquetas ARIA o desbordamiento horizontal en móviles (`320–430px`) ni desktop, diferenciando emulador de dispositivo físico (Chrome Android, Samsung Internet, Safari iOS). | El script de seguridad reporta 0 vulnerabilidades o fugas de archivos privados en `dist/`. | El script de bundle reporta 0 referencias a `mupdf` en `dist/` y todos los presupuestos en verde. | Build estático en `dist/taxitel-capacitacion/browser/` listo, sin ejecutar ningún despliegue sin orden expresa. |
| **Pruebas** | Suite `a11y-responsive.spec.ts`. | `node tools/pdf-extract/audit-security.mjs`. | `node tools/pdf-extract/audit-bundle.mjs`. | Ejecución completa del pipeline de verificación. |
| **Criterios de aceptación** | 100 % controles operables por teclado y táctil. | Cumplimiento total de §14. | Cumplimiento total de §5 y §6.3. | Todos los criterios de aceptación globales de §20 satisfechos. |
| **Condición para continuar** | Pasa a `T8.2`. | Pasa a `T8.3`. | Pasa a `T8.4`. | **🚧 Puerta Final `P8`:** Software terminado, verificado y listo para aprobación de despliegue del responsable técnico. |

---

## 18. Historial Conservado de Versiones Anteriores (v1.0, v1.1 y v2.0)

### 18.1 Decisiones originales de la v1.0 (2026-11-20) y elementos reemplazados

En la primera ejecución (basada únicamente en PARTE 1) se tomaron 6 decisiones iniciales (`DT-01` a `DT-06`):
- `DT-01`: Angular SPA estática sin backend → **Ratificada y vigente en v2.1** (§6.2).
- `DT-02`: Datos en JSON en `src/assets/data/` → **Corregida en v1.1/v2.1** a `public/content/` (estándar Angular 17+ / 22.3).
- `DT-03`: Progreso en `localStorage` → **Ratificada en v2.1** con contrato abstracto `ProgressStore` y limitaciones documentadas (§6.4).
- `DT-04`: Imágenes como assets estáticos → **Ampliada en v1.1/v2.1** con pipeline reproducible `mupdf` + `sharp`, manifiesto SHA-256 y deduplicación (§7).
- `DT-05`: Motor de capacitación genérico → **Ampliada en v2.1** en dos motores desacoplados: `engine/` (visor de capturas), `tour/` (*Interactive Product Tour*) y `features/exploration/` (Simulador H-E2 con máquina de estados).
- `DT-06`: Despliegue en Vercel Hobby → **Descartada en v1.1 y prohibida definitivamente en v2.1** por restricción de uso comercial y cláusula de entrenamiento de IA; reemplazada por **Cloudflare Free** (Workers Static Assets / Pages) o **Vercel Pro** (§15).

**Registro histórico del diagrama y reglas de v1.0 corregidos posteriormente:**
- En v1.0 se habían listado como transiciones directas `Disponible → NoDisponible`, `ServicioCalle → NoDisponible` y `ConfirmarFinalizar → NoDisponible` sin que aparecieran en PARTE 1, y se había propuesto Angular CLI 19.x. Ambos puntos fueron corregidos desde la v1.1 (cambiando a Angular 22.3.0 y clasificando toda transición en `DOC`, `INF` o `PEN`).

### 18.2 Correcciones realizadas en la v1.1 (2026-11-21 — `C-01` a `C-12`)

Se conservan íntegramente las 12 correcciones de la v1.1 (respaldo completo en [`docs/historial/ARQUITECTURA_BASE_v1.1.md`](historial/ARQUITECTURA_BASE_v1.1.md)):
`C-01` (Angular 19 → 22.3.0), `C-02` (renderizado real a 144 DPI), `C-03` (aclaración de que en v1.0 solo se habían renderizado páginas completas), `C-04` (clasificación de las 17 transiciones de PARTE 1), `C-05` (clasificación de las 20 reglas de PARTE 1), `C-06` (eliminación de servicios superfluos `NavigationService` y `HighlightService`), `C-07` (reemplazo de `InteractiveZoneDirective` por `HotspotLayerComponent`), `C-08` (soporte de 1 a N capturas por paso), `C-09` (inclusión de Fase 0 y puertas de validación), `C-10` (separación de `tools/` y `content-source/`), `C-11` (registro transparente de la instalación temporal de `pdf-parse` y `mupdf` en la raíz durante la ejecución 1) y `C-12` (renombrado de RF-06 a "Revisión libre").

### 18.3 Correcciones y consolidaciones realizadas en v2.0–v2.3 (2026-11-23 a 2026-11-25 — `C-13` a `C-27`)

| ID | Problema u omisión previa | Corrección definitiva en v2.1 |
|---|---|---|
| **C-13** | `ARQUITECTURA_BASE.md` v2.0 quedó truncado en la línea 221 (`§2.7`). | Redacción completa y verificada de las secciones `§0` a `§20` en un único documento maestro coherente. |
| **C-14** | `PROGRESO.md` permanecía estancado en la versión 1.1 del 2026-11-21. | Sincronización total de `PROGRESO.md` con la arquitectura v2.1 (2026-11-24). |
| **C-15** | El hash SHA-256 citado en v2.0 para `ARQUITECTURA_BASE_v1.1.md` terminaba en `…FAE56`. | Corregido al hash real verificado: `3A64425F081C65417231832B66E6E66AD524F4D33308FB354A698EBB9FFBAE56` (`…BAE56`). |
| **C-16** | En v1.1 el Modo Exploración apuntaba preliminarmente a `E1` (capturas estáticas). | Cerrado en **`H-E2` (Simulador híbrido reconstruido en Angular/SCSS + activos del PDF)** porque PARTES 2, 3 y 4 exigen formularios y filtros dinámicos (§8.2–8.3). |
| **C-17** | En v1.1 no existía el motor *Interactive Product Tour* reutilizable estilo Canva. | Diseñado el módulo independiente `src/app/tour/` con pasos `EXPLICATIVO`, `PRACTICO` y `CONDICIONAL`, spotlight SVG y tooltip adaptativo (§9.4). |
| **C-18** | En v1.1 había 17 transiciones y 20 reglas (solo de PARTE 1). | Expandido y auditado a **31 estados (`S01`–`S31`)**, **70 transiciones (`TR-01`–`TR-70`)**, **60 reglas (`RN-01`–`RN-60`)** y **11 vacíos (`RV-01`–`RV-11`)** cubriendo las 51 páginas. |
| **C-19** | No se sabía si las marcas rojas de los PDF eran vectores separables o píxeles incrustados. | Demostrado (`redStroke=0`, `redFill=0`) que están incrustadas en los píxeles; definida la política `annotationsBaked` con `pulse-halo`/`badge-only` (§7.2, §7.4). |
| **C-20** | No se había detectado que `P2·4`, `P3·2–5` y `P3·20` son páginas aplanadas ni que `P3·10` tiene un parche superpuesto. | Definido el pipeline mixto `embedded` + `crop` + `composite` con `mupdf` y `sharp` (§7.2–7.3). |
| **C-21** | No se había detectado que `PARTE 4` (`P4·1–6`) está duplicada al final de `PARTE 3` (`P3·14–19`) y que `P3·20 ≡ P2·4`. | Definida la deduplicación por hash (`duplicateOf`) y la división pedagógica de los 4 módulos sin pasos repetidos (§3.2, §7.2). |
| **C-22** | No se había especificado el ejecutor de pruebas unitarias para Angular 22.3. | Verificado en `@angular/build@22.3.0` (`peerDependencies`) y seleccionado **Vitest (`^5.0.0`)** (§6.1, `DA-21`). |
| **C-23** | No se había advertido la cláusula de entrenamiento de IA (*Model Training*) de los Terms of Service de Vercel Hobby (octubre 2026). | Documentada en §15.1 como razón legal adicional para prohibir Vercel Hobby y usar Cloudflare Free o Vercel Pro. |
| **C-24** | Las decisiones `DA-01` a `DA-32` no tenían tabla consolidada ni clasificación de estado, y en v2.1 `PROGRESO.md` declaraba "27 cerradas" al listar 26 IDs. | Auditadas individualmente las 32 decisiones en **§19** y sincronizado el conteo exacto en ambos documentos: **26 cerradas, 4 pendientes de autorización (`DA-03`, `DA-08`, `DA-26`, `DA-32`), 1 pendiente de validación externa (`DA-11`) y 1 descartada (`DA-04`) = 32**. |
| **C-25** | En v2.1 `§13.1` decía "agrupados en 4 familias" mientras la tabla listaba 5 familias, y la tabla `§3.2`/`T5.2` sumaba `6+5+5+4=20` procedimientos frente al total declarado de `19 procedimientos`. | Corregido en v2.2 a **5 familias de estados** (`Externo`, `Base`, `Servicio`, `Menú`, `Modal`) y a **3 procedimientos en el Módulo 4** (`6 + 5 + 5 + 3 = 19 procedimientos` y `12 + 11 + 12 + 6 = 41 pasos`). |
| **C-26** | En v2.1 `RNF-08` y `§14.1` trataban `robots.txt` y `meta noindex` como si protegieran el acceso y dejaban Cloudflare Access solo como recomendación. | Corregido en v2.2: `robots.txt` y `noindex` quedan documentados únicamente como medidas anti-indexación complementarias; **Cloudflare Access (Zero Trust)** o autenticación equivalente pasa a ser **requisito obligatorio** antes de compartir cualquier URL externa con las capturas originales no anonimizadas del Modo Capacitación (§14.1). |
| **C-27** | La auditoría pre-implementación detectó `30 tareas` (vs. 34 reales `T0.1`–`T8.4`), 4 referencias cruzadas `§X.Y` inexistentes, un espacio inicial en `' SIMULATE_EXTERNAL_SHORTCUT'` (`§10.2`) y la mención de `DA-08` junto a `DA-32` como bloqueo de Fase 0. | Corregido en v2.3: unificado el conteo a **34 tareas**, reparadas las 4 referencias cruzadas (`§3.2`, `§10.2`, `§2.2.3–§2.2.4`), eliminado el espacio del literal en `SimulationActionType`, registrada la autorización local `DA-32` (`27 + 3 + 1 + 1 = 32`) y aclarado que `DA-08` no bloquea la Fase 0. |

### 18.4 Protocolo de control de cambios arquitectónicos durante la implementación

Claude Sonnet **no está autorizado** a cambiar la estructura de carpetas, los contratos de §10.2, los estados/transiciones de §13 ni las decisiones cerradas de §19 por iniciativa propia. Si durante la implementación detecta un bloqueo técnico justificado:
1. Debe registrar una propuesta `CA-XX` en una subsección nueva de `§0` indicando: *Decisión afectada*, *Motivo técnico verificable*, *Alternativa propuesta* e *Impacto en archivos y pruebas*.
2. Debe actualizar `docs/PROGRESO.md` y solicitar la aprobación del responsable técnico antes de aplicar el cambio.

---

## 19. Auditoría y Estado Final de las 32 Decisiones Arquitectónicas (`DA-01` a `DA-32`)

Cada una de las **32 decisiones arquitectónicas (`DA-01` a `DA-32`)** ha sido auditada contra los 4 PDF y las verificaciones técnicas, y clasificada en una de las cuatro categorías oficiales:

| Categoría de estado | Cantidad exacta | Identificadores (`DA-01` a `DA-32`) | Significado contractual |
|---|---:|---|---|
| **`CERRADA`** | **28** | `DA-01`, `DA-02`, `DA-05`, `DA-06`, `DA-07`, `DA-09`, `DA-10`, `DA-12`, `DA-13`, `DA-14`, `DA-15`, `DA-16`, `DA-17`, `DA-18`, `DA-19`, `DA-20`, `DA-21`, `DA-22`, `DA-23`, `DA-24`, `DA-25`, `DA-26` *(Opción B aprobada el 2026-11-26)*, `DA-27`, `DA-28`, `DA-29`, `DA-30`, `DA-31`, `DA-32` *(autorizada implementación local el 2026-11-25)* | Decisión técnica definitiva y obligatoria para el implementador. |
| **`PENDIENTE DE AUTORIZACIÓN`** | **2** | `DA-03`, `DA-08` | Comportamiento conservador por defecto ya especificado en arquitectura; su ejecución o publicación final requiere autorización expresa del **Responsable Técnico** (ninguna bloquea la implementación local). |
| **`PENDIENTE DE VALIDACIÓN EXTERNA`** | **1** | `DA-11` *(agrupa los 11 vacíos `RV-01` a `RV-11`)* | Depende de confirmación operativa futura por parte de **Taxitel**; no bloquea al implementador porque el simulador aplica el protocolo seguro de **§12.2 y §13.5**. |
| **`DESCARTADA`** | **1** | `DA-04` *(enfoque `E1`, reemplazado por `DA-18` `H-E2`)* | Propuesta preliminar de v1.1 reemplazada tras analizar las 4 partes y conservada en el historial. |
| **TOTAL** | **32** | **`DA-01` a `DA-32` (`28 + 2 + 1 + 1 = 32`)** | **100 % de las decisiones contabilizadas y sincronizadas con `PROGRESO.md`.** |

### 19.1 Auditoría de las decisiones originales `DA-01` a `DA-16` (provenientes de v1.1)

| ID | Decisión original en v1.1 | Evaluación con los 4 PDF y fuentes oficiales | Decisión definitiva en v2.1 | Clasificación de estado | Impacto en la implementación de Sonnet |
|---|---|---|---|---|---|
| **`DA-01`** | Usar Angular 22.3.x (`~22.3.0`), TypeScript 6.0.x, RxJS 7.x, Zoneless y sin SSR. | Re-verificado en `npm` y `angular.dev` (2026-11-23/24): Angular `22.3.0` es la versión con soporte activo, compatible con Node `24.17.0` (`^24.15.0`) y exige `typescript: >=6.0 <6.1`. | **Angular `~22.3.0`, TypeScript `~6.0.0`, RxJS `~7.8.2`, Zoneless (`provideZonelessChangeDetection()`), SPA pura (`ssr: false`).** | **`CERRADA`** | Usar exactamente estas versiones en `T0.3` (`package.json`). |
| **`DA-02`** | Alojamiento en Cloudflare Free (Workers Static Assets o Pages); alternativa Vercel Pro; descartar Vercel Hobby. | Re-verificados los Terms of Service de Vercel (19-oct-2026, cláusula 4 + cláusula *Model Training*) y Cloudflare (12-sep-2025, cláusula 2.6). | **Objetivo primario: Cloudflare Free (Workers Static Assets con `wrangler.jsonc`). Alternativa paga: Vercel Pro (\$20/mes). Vercel Hobby prohibido.** | **`CERRADA`** *(despliegue sujeto a orden expresa)* | Incluir `wrangler.jsonc` (§15.3); no desplegar hasta orden del responsable técnico. |
| **`DA-03`** | Decidir si el sitio será público o de acceso restringido por contener capturas con datos reales. | Las PARTES 2 y 3 contienen nombres reales completos (`JORGEE YUCRAA CALL`, `CRHISTIAN ZIEGLER PACORI PAUCAR`), foto y placa `1DD-EDD` (`H9`), y las capturas originales del Modo Capacitación no están anonimizadas (`§7.4`). | **El despliegue permanece bloqueado hasta autorización expresa. Dado que `robots.txt` y `meta noindex` son solo medidas anti-indexación y NO controlan el acceso, se establece Cloudflare Access (Zero Trust) o autenticación equivalente como requisito obligatorio antes de compartir cualquier URL externa que sirva las capturas originales (§14.1).** | **`PENDIENTE DE AUTORIZACIÓN`** | Implementar `noindex` y `robots.txt` en `T0.3`/`T8.2` como medidas complementarias; prohibido presentar una URL pública no indexable como privada o desplegar sin firma del responsable técnico. |
| **`DA-04`** | Enfoque preliminar `E1` (prototipo sobre capturas) para el Modo Exploración, diferido hasta ver las 4 partes. | PARTES 2, 3 y 4 exigen formularios y controles con estado dinámico (`−/+`, formulario `Vales digitales Taxitel` con listas `+/✕`, checkboxes de recarga, switch `Sólo Vales` y Modo Nocturno) que `E1` no puede simular. | **Se descarta `E1` para el simulador y se aprueba la arquitectura híbrida `H-E2` (definida en `DA-18` y §8.3).** El Modo Capacitación se construye en Fases 3–5 y el Modo Exploración H-E2 en Fases 6–7. | **`DESCARTADA`** *(reemplazada por `DA-18`)* | Implementar el Simulador como componentes Angular H-E2 gobernados por `StateMachine`, no como hotspots sobre PNGs. |
| **`DA-05`** | Aceptar `localStorage` en v1 para autoaprendizaje sin backend ni reportes centralizados. | Los 4 PDF confirman que todo el material es de entrenamiento individual; no hay requisito de examen calificado en servidor en esta etapa. | **Se ratifica `localStorage` (`taxitel.progress.v1`) detrás de la interfaz `ProgressStore`, sin backend en v1.** Condición de disparo para backend v2 documentada en §6.4. | **`CERRADA`** | Implementar `LocalStorageProgressStore` en `T1.3` mediante token de inyección `PROGRESS_STORE`. |
| **`DA-06`** | Política sobre capturas con marcas rojas incrustadas: preferir limpias, no duplicar resaltados y no retocar píxeles. | Demostrado (`H2`) que las 51 páginas tienen `redStroke=0`: todas las marcas rojas están en los píxeles de las imágenes incrustadas (29 objetos con marcas, 31 limpios). | **Conservar los píxeles originales sin retoque; declarar `annotationsBaked: true\|false` en cada captura y usar `pulse-halo` o `badge-only` cuando `annotationsBaked === true` (§7.4).** | **`CERRADA`** | Implementar soporte de `annotationsBaked` en `HighlightOverlayComponent` (`T3.1`). |
| **`DA-07`** | Reordenar didácticamente la página `P1·13` (diálogo de confirmación) inmediatamente después de `P1·10`. | Confirmado en el re-contraste de PARTE 1: `P1·13` es la continuación inmediata de `P1·10` (`COMPLETAR SERVICIO` → `¿Seguro desea finalizar este servicio?`). | **En el Módulo 1 (`parte1`), el paso de `P1·13` se ubica inmediatamente después del paso de `P1·10`, conservando `source.page = 13`.** | **`CERRADA`** | Aplicar este orden en `public/content/parte1/module.json` (`T4.2`). |
| **`DA-08`** | Copiar los 4 PDF originales a `content-source/pdf/` dentro de un repositorio GitHub privado. | Necesario para que `extract.mjs` y `verify.mjs` sean 100 % reproducibles, pero requiere autorización del propietario para subir los PDF a GitHub privado. | **El pipeline lee de `content-source/pdf/`; por defecto `content-source/pdf/*.pdf` se mantiene local (ignorado en `.gitignore`) hasta que el responsable técnico autorice versionarlos en el repositorio privado.** | **`PENDIENTE DE AUTORIZACIÓN`** | Incluir `content-source/pdf/*.pdf` en `.gitignore` por defecto en `T0.4` hasta recibir autorización del responsable técnico. |
| **`DA-09`** | Regla de navegación en el Modo Capacitación (salto entre pasos). | Con el motor *Interactive Product Tour* (§9.4), el conductor necesita poder avanzar/retroceder, omitir una práctica si se atasca y repasar libremente al terminar. | **Botones `Anterior`, `Siguiente` y `Omitir` siempre disponibles; en el índice lateral se puede saltar a cualquier paso ya visitado, y al completar el módulo queda habilitado el salto libre a los 41 pasos.** | **`CERRADA`** | Implementar esta regla en `ProcedureIndexComponent` y `TrainingPlayerComponent` (`T4.1`). |
| **`DA-10`** | Sin librería de UI externa (SCSS propio) y animaciones CSS. | Reproducir fielmente la interfaz móvil de Taxitel (Claro y Nocturno) con Angular Material obligaría a sobreescribir estilos pesados e innecesarios. | **SCSS nativo con tokens CSS (`_tokens.scss`, §8.4) y animaciones CSS puras con soporte `prefers-reduced-motion`. Cero librerías de componentes externas.** | **`CERRADA`** | No instalar Angular Material, PrimeNG ni Tailwind; usar SCSS puro. |
| **`DA-11`** | Validar con Taxitel las transiciones y reglas pendientes (`T05, T09, T11, T17, R09, R12, R19, R20`). | Las PARTES 2, 3 y 4 **resolvieron** `T05` (`P2·5`), `T17` (`P2·8–10`), `R12` (`P2·7`) y `R20` (`P3·2–13`). Quedan **11 vacíos reales (`RV-01` a `RV-11`, §12.2)** que los 4 PDF no aclaran. | **Se consolidan las dudas de negocio en el catálogo `RV-01` a `RV-11` (§12.2) para consulta externa a Taxitel; mientras tanto, el simulador ejecuta el protocolo de simulación segura de §13.5.** | **`PENDIENTE DE VALIDACIÓN EXTERNA`** | Implementar los comportamientos seguros de `RV-01` a `RV-11` y `UnconfirmedBehaviorBannerComponent` sin bloquear el desarrollo. |
| **`DA-12`** | Limpiar `package.json`, `package-lock.json` y `node_modules/` temporales de la raíz en la Tarea `T0.2`. | Verificado en el workspace: esos 3 elementos siguen en la raíz con `mupdf` y `pdf-parse` instalados el 2026-11-20. | **Obligatorio ejecutar `T0.2` antes de `ng new`: eliminar `pdf-parse`, limpiar la raíz y aislar `mupdf` + `sharp` en `tools/pdf-extract/`.** | **`CERRADA`** | Ejecutar en `T0.2` como prerrequisito de `T0.3`. |
| **`DA-13`** | Mapeo de PARTE 1 en 6 procedimientos y 12 pasos. | Contraste con `P1·1–13` confirma que los 6 procedimientos y 12 pasos cubren las 13 páginas sin omisiones. | **Aprobado el mapeo de PARTE 1 (6 procedimientos, 12 pasos) y extendido en §3.2 a los 4 módulos (19 procedimientos, 41 pasos en total).** | **`CERRADA`** | Implementar en `public/content/parte1..4/module.json` (`T4.2`–`T5.2`). |
| **`DA-14`** | Esquema visual de la aplicación web basado en colores de marca Taxitel. | Las capturas de las 4 partes documentan tanto los colores de estado (rojo `#F52D1C`, verde `#19A938`, azul `#2395F3`, ámbar `#F5A623`) como los dos temas de la app (Claro y Nocturno `#1C2230`). | **Shell de la aplicación web en diseño limpio de alto contraste con acentos oficiales Taxitel (rojo/verde/gris) y contenedor del simulador con soporte dual Claro / Nocturno (§8.4).** | **`CERRADA`** | Codificar los tokens de §8.4 en `src/styles/_tokens.scss` (`T1.4`). |
| **`DA-15`** | Aplazar PWA (Service Worker offline) y locución de audio para después del MVP. | Mantiene la complejidad del MVP acotada y evita problemas de caché agresivo durante las primeras revisiones. | **PWA y locución de audio quedan excluidos del MVP v1.0 (§1.2).** | **`CERRADA`** | No instalar `@angular/service-worker` en v1. |
| **`DA-16`** | Orden de trabajo: analizar PARTE 2 antes de implementar. | En las ejecuciones 3 y 4 se completó el análisis exhaustivo de las **cuatro partes (51 páginas)**. | **Cumplida y superada: las 4 partes ya están analizadas; el siguiente paso tras la aprobación del responsable técnico es pasar directamente a la implementación con Sonnet (Fase 0).** | **`CERRADA`** | Sonnet recibe los 4 módulos ya analizados y especificados. |

### 19.2 Nuevas decisiones arquitectónicas `DA-17` a `DA-32` (derivadas del análisis de las 4 partes)

| ID | Tema de la decisión | Decisión definitiva en v2.1 y justificación técnica | Clasificación de estado | Impacto en la implementación de Sonnet |
|---|---|---|---|---|
| **`DA-17`** | **Deduplicación pedagógica y binaria entre PARTE 3 (`P3·14–20`) y PARTE 4 / PARTE 2** | **El Módulo 3 cubre `P3·1–13` (Menú Hamburguesa) y el Módulo 4 cubre `P4·1–6` (`≡ P3·14–19`, Vales Corporativos).** Las 8 imágenes de `P3·15–19` y la de `P3·20` (`≡ P2·4`) se marcan con `duplicateOf` en `manifest.json` y se referencian en `duplicateSources` sin duplicar archivos `.webp` ni pasos (§2.2.3, §2.2.4, §3.2, §7.2). | **`CERRADA`** | Configurar `duplicateOf` en `extract.mjs` (`T2.2`) y la nota de enlace en `parte3/module.json` (`T5.1`). |
| **`DA-18`** | **Arquitectura definitiva del Simulador en Modo Exploración (`H-E2`)** | **Se selecciona la arquitectura híbrida `H-E2`:** pantallas, formularios y diálogos reconstruidos como componentes Angular/SCSS ligeros dentro de `PhoneFrameComponent`, reutilizando íconos/mapas extraídos de los PDF, gobernados por la máquina de estados (`S01`–`S31`, `TR-01`–`TR-70`) y con botón *"Ver captura original del PDF"* (§8.2–8.3). | **`CERRADA`** | Implementar en Fases 6 y 7 (`T6.1`–`T7.5`). |
| **`DA-19`** | **Unificación del motor *Interactive Product Tour* (`src/app/tour/`)** | **Un único motor de recorridos (`TourEngineService`, `TourOverlayComponent`, `TourTooltipComponent`, `TourProgressComponent`) gobierna tanto el Modo Capacitación (sobre capturas) como las misiones guiadas del Modo Exploración (sobre el simulador vivo)**, reemplazando a `StepViewer/InstructionPanel/StepNavigation/ProgressBar` de v1.1 (§9.2, §9.4). | **`CERRADA`** | Implementar `src/app/tour/` en Fase 3 (`T3.2`–`T3.4`) y reutilizarlo en Fases 4 y 7. |
| **`DA-20`** | **Gestión de estado reactivo con Angular Signals y ejecución Zoneless** | **Todo el estado de UI, del motor de recorridos y del simulador se implementa con Angular Signals (`signal`, `computed`, `input`, `output`) y `provideZonelessChangeDetection()`.** No se introduce NgRx, Akita ni `BehaviorSubject` para estado de componentes (§6.1). | **`CERRADA`** | Usar Signals en todos los servicios y componentes. |
| **`DA-21`** | **Ejecutor de pruebas unitarias: Vitest** | **Se selecciona Vitest (`^5.0.0`) con el builder oficial `@angular/build:unit-test`** verificado en `@angular/build@22.3.0` (`peerDependencies: vitest ^4.0.8 \|\| ^5.0.0`), por velocidad, soporte nativo de ESM y ejecución sin navegador pesado (§6.1). | **`CERRADA`** | Configurar y ejecutar pruebas con Vitest desde `T0.3`. |
| **`DA-22`** | **Aislamiento de licencia `AGPL-3.0` de `mupdf` y uso de `sharp` (`Apache-2.0`)** | **`mupdf` y `sharp` se instalan exclusivamente en `tools/pdf-extract/package.json`** como herramientas locales de extracción y recorte. Está prohibido añadir `mupdf` al `package.json` de la app Angular o empaquetarlo en `dist/` (§6.3, `R3`). | **`CERRADA`** | Verificar con `audit-bundle.mjs` en `T8.3`. |
| **`DA-23`** | **Tratamiento de las 5 diapositivas aplanadas (`P2·4`, `P3·2–5`) y la captura compuesta (`P3·10`)** | **`P2·4` se extrae como lámina didáctica completa; `P3·2`, `P3·3`, `P3·4` y `P3·5` se recortan de forma determinista (`method: "crop"`) con `sharp`; `P3·10` (derecha) se compone uniendo `P3p10#2` y el parche `P3p10#3` (`method: "composite"`)** (§7.2–7.3). | **`CERRADA`** | Codificar las coordenadas de recorte y composición en `tools/pdf-extract/extract.mjs` (`T2.2`). |
| **`DA-24`** | **Límite de ampliación visual de capturas (`max-scale: 1.3×`)** | Dado que las capturas originales miden entre `253 px` y `470 px` de ancho (`H5`), **`ScreenCaptureComponent` limita el ancho máximo renderizado a `1.3×` del ancho nativo** dentro de `PhoneFrameComponent` para evitar degradación visual (`RNF-03`). | **`CERRADA`** | Aplicar restricción CSS en `ScreenCaptureComponent` (`T3.1`). |
| **`DA-25`** | **Soporte dual de Modo Nocturno y Modo Claro en el Simulador** | Conforme a `P3·13`, **el Simulador H-E2 implementa el cambio en vivo entre tema oscuro (`dark`) y tema claro (`light`)** mediante la transición `TR-64` (`TOGGLE_NIGHT_MODE`) desde el menú lateral (§8.4). | **`CERRADA`** | Implementar tokens `[data-sim-theme="light"\|"dark"]` y transición `TR-64` (`T7.4`). |
| **`DA-26`** | **Política sobre datos personales reales en el Modo Capacitación y en el Simulador H-E2 (`CA-01`)** | **Aprobada Opción B (2026-11-26):** se conservan intactos los 4 PDF originales y las maestras PNG en `content-source/` (todo `content-source/` excluido de Git en `.gitignore`); los `.webp` derivados de `public/content/` se generan con `sharp` aplicando **anonimización determinista** sobre nombres completos, fotografías, placas, direcciones y datos operativos identificables (conservando UI genérica). En el Simulador H-E2 se fija **`useAnonymizedNamesInSimulator: true`** (`CONDUCTOR DEMO X13`, `PASAJERO DEMO`, `ABC-123`). **La anonimización no sustituye a Cloudflare Access (`DA-03`)**, que sigue siendo obligatorio antes de cualquier publicación externa. | **`CERRADA`** *(Opción B aprobada el 2026-11-26)* | Aplicar reglas de `anonymization.rules.mjs` en `optimize.mjs` (`T2.3`), excluir `content-source/` y WebP en `.gitignore`, y activar `useAnonymizedNamesInSimulator: true` en `seed-data.json`. |
| **`DA-27`** | **Protocolo visual de transparencia para comportamientos `INF` y `PEN` (`UnconfirmedBehaviorBannerComponent`)** | **Toda transición o regla clasificada como `INF` o `PEN` activa `UnconfirmedBehaviorBannerComponent` fuera del marco del teléfono**, explicando qué parte es inferida o pendiente de validación por Taxitel y ofreciendo selectores de escenario en puntos de bifurcación (§12.2, §13.5). | **`CERRADA`** | Implementar en `T6.3` y `T7.1`. |
| **`DA-28`** | **Resolución de las discrepancias de Claves (`C1`, `P3·7`) y Contador de 50 viajes / 2 % (`C2`, `P3·10–11`)** | En `Claves` (`S24`) se muestran las 2 tablas exactas de la captura (`CLAVES` 1–11 y `Zonas` 1–11) más un bloque separado con las claves adicionales citadas en el texto lateral (`CIELO 3`, `A1`, `A2`, `OQ`, `LB`, `PUNTO PARAISO`). En `Cobrar vales` (`S27`) se enseña la regla de ventana móvil de 7 días y se muestra el estado de 50 viajes con `Comisión 2%` documentando la discrepancia en `RV-07` y `RV-08`. | **`CERRADA`** *(con `RV-07`/`RV-08` en validación externa)* | Implementar ambas vistas con sus notas didácticas en `T5.1` y `T7.4`. |
| **`DA-29`** | **Validación didáctica del formulario `Vales digitales Taxitel` (`S16`)** | El formulario exige seleccionar una `Empresa`, tener al menos 1 pasajero y 1 destino en filas individuales (`RN-55`, `RN-56`), incluye un asistente para `Nota adicional` (espera `1 sol / 3 min`, carga, mensajería, peaje/playa/aeropuerto, `RN-57`), advierte si detecta opiniones personales o precios sugeridos (`RN-56`), y en `S17` exige puntuar al pasajero (`≥ 1★`, `RN-59`) antes de `COMPLETAR SERVICIO`. | **`CERRADA`** | Implementar en `SimulationRules` (`T6.1`) y `DigitalVoucherFormScreenComponent` (`T7.3`). |
| **`DA-30`** | **Simulación segura de acciones externas (`A50`, `⚠`, `RECARGAR`, `Waze`, `Maps`, `Teléfono 📞`)** | **Todas las acciones que en la app real contactan servicios externos se ejecutan como transiciones locales en memoria**, mostrando un mensaje claro de confirmación simulada y la insignia permanente `"MODO SIMULACIÓN DE PRÁCTICA"` (§14.2, `R14`). | **`CERRADA`** | Implementar en `T7.2` y verificar con `audit-security.mjs` en `T8.2`. |
| **`DA-31`** | **Misiones guiadas (`Interactive Product Tours`) sobre el Simulador H-E2** | Se definen **4 misiones prácticas en `public/content/tours/simulator-tours.json`** (una por cada módulo temático) que combinan pasos `EXPLICATIVO`, `PRACTICO` y `CONDICIONAL` sobre el simulador vivo (`RF-15`). | **`CERRADA`** | Implementar en `T7.5`. |
| **`DA-32`** | **Gobernanza y autorización de inicio de implementación** | **El Responsable Técnico autorizó el 2026-11-25 el inicio de la implementación local por fases (`T0.1`–`T8.4`) manteniendo bloqueado cualquier despliegue o publicación (`DA-03`, `DA-26`).** | **`CERRADA`** *(implementación local autorizada; despliegue bloqueado)* | Ejecutar por fases deteniéndose en cada Puerta de Validación (`P0` a `P8`). |

### 19.3 Resumen ejecutivo de las 2 decisiones pendientes de autorización del Responsable Técnico

| Cuándo se requiere | IDs | Qué debe autorizar o decidir el Responsable Técnico |
|---|---|---|
| **1. Al decidir sobre versionado remoto de fuentes (`T0.4` opcional, no bloqueante)** | **`DA-08`** | Por defecto `content-source/` completo (incluidos los 4 PDF y maestras) y las WebP en etapa local permanecen excluidos de Git mediante `.gitignore`. Solo requerirá nueva decisión si se desea cambiar esta regla. |
| **2. Antes de un futuro despliegue externo (post-Fase 8)** | **`DA-03`** | Autorizar expresamente la publicación externa y configurar **Cloudflare Access (Zero Trust)** delante del dominio desplegado (requisito obligatorio que **no** se sustituye por la anonimización de `DA-26`). |
| **3. Consulta opcional al área operativa de Taxitel (no bloquea implementación)** | **`DA-11` (`RV-01`..`RV-11`)** | Si Taxitel aclara en el futuro alguno de los 11 vacíos de los PDF (§12.2), bastará con actualizar el JSON/catálogo de transiciones sin cambiar la arquitectura. |

---

## 20. Criterios de Aceptación Globales de la Arquitectura y del Producto

### 20.1 Criterios de aceptación de esta entrega arquitectónica (verificados al 100 % en v2.3)

- [x] **CA-ARQ-01 (Cobertura documental):** los 4 PDF (13 + 12 + 20 + 6 = 51 páginas) y sus 72 objetos de imagen incrustados (60 únicos, 12 duplicados) están inventariados con sus hashes SHA-256, dimensiones y método de extracción (§2, §7.2).
- [x] **CA-ARQ-02 (Clasificación honesta):** el 100 % de las 60 reglas de negocio (`RN-01` a `RN-60`), las 70 transiciones (`TR-01` a `TR-70`) y los 11 vacíos (`RV-01` a `RV-11`) están clasificados como `DOC`, `INF` o `PEN` con referencia `Doc·Pág` (§12, §13).
- [x] **CA-ARQ-03 (Definición de modos, estados y motores):** están especificados sin ambigüedad el Modo Capacitación (4 módulos, 19 procedimientos, 41 pasos, §3.2, §9.2), el Modo Exploración / Simulador H-E2 (31 estados en 5 familias y 70 transiciones, §8.3, §9.3, §13.1) y el motor reutilizable *Interactive Product Tour* (§9.4).
- [x] **CA-ARQ-04 (Contratos completos):** los 16 modelos TypeScript y el esquema JSON están definidos con propiedades, tipos, obligatoriedad y restricciones (§10.2–10.3).
- [x] **CA-ARQ-05 (Plan ejecutable):** las 9 fases (`Fase 0` a `Fase 8`), 34 tareas (`T0.1` a `T8.4`) y 9 puertas de validación (`P0` a `P8`) especifican archivos, responsabilidades, ubicación de la lógica, dependencias, pruebas y criterios de aceptación (§17).
- [x] **CA-ARQ-06 (Sincronización documental y seguridad):** `docs/ARQUITECTURA_BASE.md` (v2.3), `docs/PROGRESO.md` (v2.3) y el respaldo `docs/historial/ARQUITECTURA_BASE_v1.1.md` coinciden exactamente en el conteo de las 32 decisiones (`27 + 3 + 1 + 1`), métricas y arquitectura de privacidad (Cloudflare Access obligatorio para URLs externas con capturas originales, diferenciando repositorio Git privado, exclusión de `content-source/` en `dist/`, anti-indexación y control de acceso real, §14.1).

### 20.2 Criterios de aceptación del software terminado (Puerta Final `P8` para Claude Sonnet)

1. **CA-SW-01 (Pipeline de recursos):** `node tools/pdf-extract/verify.mjs --all` y `node tools/pdf-extract/validate-content.mjs` terminan con código `0`, confirmando que todas las imágenes `.webp` provienen de los 4 PDF originales sin alteración de píxeles.
2. **CA-SW-02 (Modo Capacitación):** un usuario puede recorrer los 4 módulos (19 procedimientos: `6 + 5 + 5 + 3`, y 41 pasos: `12 + 11 + 12 + 6`) de principio a fin, visualizar las capturas con límite `1.3×`, realizar las prácticas sobre hotspots, recibir retroalimentación al fallar, omitir, retroceder, reiniciar y ver su progreso persistido tras recargar el navegador.
3. **CA-SW-03 (Simulador H-E2 y Máquina de Estados):** los 31 estados (`S01`–`S31`, en sus 5 familias) y las 70 transiciones (`TR-01`–`TR-70`) pasan sus pruebas unitarias en Vitest y son operables en la interfaz, incluyendo el cotizador `−/+`, el formulario `Vales digitales Taxitel`, la selección y cobro de vales en `Cobrar vales`, los filtros de `Historial` y `Normas`, el cambio en vivo entre Modo Nocturno y Modo Claro y el banner `UnconfirmedBehaviorBannerComponent` para transiciones `INF`/`PEN`.
4. **CA-SW-04 (Misiones Interactive Product Tour):** las 4 misiones guiadas sobre el simulador ejecutan pasos `EXPLICATIVO`, `PRACTICO` y `CONDICIONAL` con spotlight SVG, auto-scroll y posicionamiento adaptativo del tooltip.
5. **CA-SW-05 (Calidad, Seguridad, Privacidad y Licencias):** `npm test -- --watch=false`, `npm run build`, `audit-security.mjs` y `audit-bundle.mjs` pasan sin errores, verificando: 0 referencias a `mupdf` en `dist/`, 0 archivos de `content-source/` o `tools/` en `dist/`, 0 llamadas a servicios externos reales, presencia de `robots.txt` + meta `noindex` como medidas complementarias, soporte del flag `useAnonymizedNamesInSimulator` y requisito documentado de **Cloudflare Access** antes de compartir cualquier URL externa con las capturas originales.

---

*Documento `docs/ARQUITECTURA_BASE.md` versión 2.3 + `CA-01` + `CA-02` — Actualizado el 2026-11-30 por Gemini 4 Neon (sobre consolidación v2.2 de Gemini 4 Argon y v2.3). Estado: **ARQUITECTURA TAXITEL v2.3 (`+ CA-01, CA-02`) — AUTORIZADA PARA IMPLEMENTACIÓN LOCAL POR FASES (`DA-32`)**.*
