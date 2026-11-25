# TAXITEL — Arquitectura Base del Proyecto

> **Versión:** 1.1 — Auditada y corregida (basada en PARTE 1)
> **Fecha v1.0:** 2026-11-20 · **Fecha v1.1:** 2026-11-21
> **Autor:** Arquitecto de Software (Claude Opus)
> **Estado:** ⏳ Pendiente de aprobación del responsable técnico
> **Alcance de la información:** solo PARTE 1 ha sido analizada. PARTES 2–4 están pendientes; nada de este documento describe su contenido.

---

## 0. Control de cambios

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 1.0 | 2026-11-20 | Versión preliminar: análisis de PARTE 1, arquitectura Angular SPA estática, plan de tareas inicial. |
| 1.1 | 2026-11-21 | Auditoría técnica: Angular 19 → 22.3; alojamiento Vercel Hobby descartado para Taxitel; separación de Modo Capacitación / Modo Exploración; estado real de la gestión de imágenes; clasificación de reglas y transiciones (documentadas / inferidas / pendientes); limitaciones de localStorage; carpeta `public/` en lugar de `src/assets/`; modelo de paso con varias capturas; plan de tareas reordenado con Fase 0 y puertas de validación. Detalle en §16. |

---

## 1. Objetivo del Proyecto

Desarrollar una **aplicación web de capacitación** para conductores de Taxitel que permita aprender a utilizar la aplicación móvil mediante instrucciones visuales, interactivas y paso a paso.

**No es** un visor de PDF ni una presentación de diapositivas. Es una aplicación web funcional con:

- Módulos de capacitación organizados por temas
- Capturas originales de la app Taxitel con resaltado visual
- Instrucciones paso a paso con navegación
- Zonas señaladas sobre botones y elementos
- Seguimiento de progreso
- (Fase posterior) Modo exploración con simulación de pantallas

---

## 2. Análisis de PARTE 1

### 2.1 Resumen del Documento

PARTE 1 es una presentación de 13 páginas (formato 16:9) titulada **"Capacitación del uso del aplicativo"**. Contiene capturas de pantalla reales de la aplicación móvil Taxitel (versión conductor; el ícono en el teléfono se llama "Conductor") con explicaciones en texto grande.

**Formato:** texto explicativo a un lado y una o dos capturas de la app al otro. Muchas capturas muestran **recuadros rojos**, **flechas rojas** y, en un caso, **números manuscritos (1, 2)**. Aún no se ha verificado si esas marcas están incrustadas en los píxeles de la captura o son dibujos vectoriales superpuestos en el PDF (ver §7).

> [!NOTE]
> El orden de las páginas no es estrictamente cronológico: la página 13 (diálogo de confirmación) continúa el flujo de la página 10, pero aparece después de las páginas de chat (11) y emergencia (12).

### 2.2 Pantallas Identificadas

| # | Pantalla | Descripción | Página(s) |
|---|----------|-------------|-----------|
| P1 | Portada | Logo Taxitel con slogan "ELIGE VIAJAR SEGURO" (no es captura de la app) | 1 |
| P2 | Escritorio del celular (Android) | Ícono de la app "Conductor" resaltado | 2 |
| P3 | Estado NO DISPONIBLE | Pantalla roja, cara dormida, texto "NO DISPONIBLE", barra inferior con 3 botones | 3, 4, 11, 12 |
| P4 | Diálogo "Cambiar estado" | Opciones "Disponible" (ícono verde) y "Servicio de Calle" (ícono azul) | 4, 5, 7 |
| P5 | Lista de viajes | Encabezado verde "SEMIRURAL PACHACUTEC / 1 Vehículo"; tarjetas con origen, destino, distancias, calificación, precio, ícono de Yape | 6 |
| P6 | Estado SERVICIO DE CALLE | Pantalla azul, ícono de persona, botón "Iniciar servicio" | 8 |
| P7 | Servicio en curso | Título "Servicio", "Semirural Pachacutec", botones "A50" y "Chat Base", "Servicio de calle", "EFECTIVO", botón "FINALIZAR" | 9 |
| P8 | Precio sugerido | Tarjeta verde "EFECTIVO S/ 6.50", "Ver detalles", botón "COMPLETAR SERVICIO" | 10 |
| P9 | Confirmación de finalización | Diálogo "¿Seguro desea finalizar este servicio?" — "Cancelar" / "Sí, finalizar" (sobre P8) | 13 |
| P10 | Mensajes | Lista de mensajes ("NAVE PARA…", "MALL PLAZA…"), campo "Escribe un mensaje", botón enviar | 11 |
| P11 | Alerta de emergencia | Pop-up "¿Deseas enviar alerta de emergencia?" — "Cancelar" / "Enviar" | 12 |

### 2.3 Elementos de UI Identificados

#### Barra Superior
- **Menú hamburguesa** (≡) — esquina superior izquierda (su contenido **no** se muestra en PARTE 1)
- **Logo Taxitel** — centro superior
- En la lista de viajes: **nombre de zona** ("SEMIRURAL PACHACUTEC") y **"1 Vehículo"** sobre fondo verde

#### Barra Inferior (3 botones, visible en P3, P5 y P6)
| Posición | Ícono | Función según PARTE 1 |
|----------|-------|---------|
| Izquierda | 💬 Burbuja | Chat con la operadora (p. 11) |
| Centro | ⇄ Flechas (naranja) | Cambiar estado (p. 4) |
| Derecha | ⚠ Triángulo | Alerta de emergencia (p. 12) |

#### Botones de Acción
- **"Iniciar servicio"** (P6) · **"FINALIZAR"** (P7) · **"COMPLETAR SERVICIO"** (P8)
- **"Cancelar" / "Sí, finalizar"** (P9) · **"Cancelar" / "Enviar"** (P11)
- **"A50"**, **"Chat Base"**, **"Ver detalles"** — visibles pero **no explicados** en PARTE 1

### 2.4 Transiciones entre Pantallas (auditadas)

> [!IMPORTANT]
> **Corrección v1.1:** el diagrama de estados de la v1.0 mezclaba transiciones documentadas con inferencias (por ejemplo, "Sí, finalizar → No Disponible" y "Disponible → No Disponible" no aparecen en el PDF). Se reemplaza por el siguiente diagrama, donde las líneas continuas son transiciones documentadas y las punteadas son inferidas o pendientes. El diagrama v1.0 se conserva en §16.3.

**Criterios de clasificación**
- **Documentada:** el texto o la imagen del PDF la muestra explícitamente.
- **Inferida:** se deduce de la secuencia de páginas o de convenciones visuales, pero el PDF no la afirma.
- **Pendiente de validación:** no hay evidencia en PARTE 1; requiere confirmación (Taxitel o PARTES 2–4).

```mermaid
flowchart TD
    ESC["Escritorio del celular"] -->|"T01 tocar ícono Conductor"| ND["NO DISPONIBLE"]
    ND -->|"T02 botón cambiar estado"| DLG["Diálogo Cambiar estado"]
    DLG -.->|"T03 Disponible (inferida)"| LV["Lista de viajes"]
    DLG -->|"T04 Servicio de Calle"| SC["SERVICIO DE CALLE"]
    LV -.->|"T05 seleccionar viaje (pendiente)"| Q1["¿Pantalla siguiente?"]
    SC -->|"T06 Iniciar servicio"| SEC["Servicio en curso"]
    SEC -->|"T07 FINALIZAR"| PS["Precio sugerido"]
    PS -.->|"T08 COMPLETAR SERVICIO (inferida)"| CF["Confirmar finalización"]
    CF -.->|"T09 Sí, finalizar (pendiente)"| Q2["¿Estado final?"]
    CF -.->|"T10 Cancelar (inferida)"| PS
    ND -->|"T12 botón chat"| MSG["Mensajes"]
    ND -->|"T14 botón alerta"| EMG["Alerta de emergencia"]
```

| ID | Transición | Clasificación | Evidencia |
|----|-----------|---------------|-----------|
| T01 | Escritorio → app abierta en NO DISPONIBLE (tocar "Conductor") | **Documentada** | p. 2 ("Ingrese al aplicativo", ícono resaltado); p. 3 ("En primer lugar nos sale NO DISPONIBLE") |
| T02 | NO DISPONIBLE → diálogo "Cambiar estado" (botón ⇄) | **Documentada** | p. 4: flecha y recuadro sobre ⇄ y captura del diálogo |
| T03 | Diálogo → "Disponible" → lista de viajes | **Inferida** | p. 5 resalta "Disponible"; p. 6 muestra viajes. El PDF no dice que p. 6 sea el resultado directo de p. 5 ni rotula la pantalla como "Disponible" |
| T04 | Diálogo → "Servicio de Calle" → pantalla azul | **Documentada** | p. 7 ("Cuando seleccionamos servicio de calle") + p. 8 (pantalla "SERVICIO DE CALLE") |
| T05 | Lista de viajes → seleccionar viaje → ? | **Pendiente de validación** | p. 6 dice "para poder seleccionar", pero no hay captura del resultado |
| T06 | SERVICIO DE CALLE → "Iniciar servicio" → servicio en curso | **Documentada** | p. 8 ("le da iniciar servicio"); p. 9 ("Nos aparecerá esta opción") |
| T07 | Servicio en curso → "FINALIZAR" → precio sugerido | **Documentada** | p. 9 ("Le damos a Finalizar"); p. 10 ("Luego nos aparecerá un precio sugerido") |
| T08 | Precio sugerido → "COMPLETAR SERVICIO" → diálogo de confirmación | **Inferida** | p. 13 muestra el diálogo sobre la pantalla de precio, pero su texto repite el de p. 10 y no describe el diálogo |
| T09 | Confirmación → "Sí, finalizar" → ? | **Pendiente de validación** | No hay captura posterior. *La v1.0 indicaba "→ NO DISPONIBLE" sin evidencia* |
| T10 | Confirmación → "Cancelar" → vuelve a precio sugerido | **Inferida** | Convención de UI; no documentado |
| T11 | Disponible → No Disponible; Servicio de Calle → No Disponible; Disponible ↔ Servicio de Calle | **Pendiente de validación** | El diálogo solo se muestra desde NO DISPONIBLE (2 opciones). Se desconoce qué opciones ofrece desde otros estados |
| T12 | NO DISPONIBLE → Mensajes (botón 💬) | **Documentada** | p. 11 |
| T12b | Mensajes accesible desde Lista de viajes / Servicio de Calle | **Inferida** | La barra inferior es visible en p. 6 y p. 8, pero no se muestra su uso ahí |
| T13 | Mensajes → volver (flecha ←) | **Inferida** | Flecha visible en p. 11; no explicada |
| T14 | NO DISPONIBLE → pop-up de emergencia (botón ⚠) | **Documentada** | p. 12 |
| T15 | Emergencia → "Enviar" envía la alerta | **Documentada** (efecto posterior **pendiente**) | p. 12 ("envía una alerta de emergencia"); no se muestra qué ocurre después |
| T16 | Emergencia → "Cancelar" cierra el pop-up | **Inferida** | Convención de UI |
| T17 | Servicio en curso → "A50" / "Chat Base" | **Pendiente de validación** | Botones visibles en p. 9, sin explicación |

### 2.5 Procedimientos Documentados

> Los pasos marcados con *(inferido)* no están afirmados en el PDF.

#### Procedimiento 1: Abrir la Aplicación (p. 2–3)
1. Localizar el ícono **"Conductor"** en el escritorio del celular
2. Tocar el ícono para abrir la app
3. La app muestra el estado **NO DISPONIBLE**

#### Procedimiento 2: Cambiar Estado (p. 4, 5, 7)
1. Tocar el botón central de la barra inferior (⇄)
2. Se abre el diálogo "Cambiar estado"
3. Seleccionar **"Disponible"** (recibir servicios) o **"Servicio de Calle"** (servicios tomados en la calle)

#### Procedimiento 3: Ver Viajes (p. 6)
1. En la pantalla de viajes se listan servicios
2. Cada tarjeta muestra: tiempo ("Hace 5 minutos"), origen (punto verde), destino (cuadro rojo), referencias entre corchetes, distancias en Kms, calificación (★), precio (S/) y, en un caso, logo de Yape
3. Seleccionar un viaje — *el resultado no está documentado (T05)*

#### Procedimiento 4: Servicio de Calle (p. 7–9)
1. Cambiar estado a "Servicio de Calle"
2. Ejemplo del PDF: un pasajero levanta la mano, pide ir al "óvalo del Avelino", el conductor dice 12 y acuerdan ese precio
3. Tocar **"Iniciar servicio"**
4. Aparece la pantalla de servicio en curso

#### Procedimiento 5: Finalizar Servicio (p. 9, 10, 13)
1. Al llegar al destino, tocar **"FINALIZAR"**
2. Aparece un **precio sugerido** (ejemplo: S/ 6.50)
3. Tocar **"COMPLETAR SERVICIO"**
4. *(inferido)* Aparece "¿Seguro desea finalizar este servicio?"
5. Tocar **"Sí, finalizar"** — *estado posterior no documentado (T09)*

#### Procedimiento 6: Chat con Operadora (p. 11)
1. Tocar el ícono 💬 de la barra inferior
2. Se abre la pantalla **Mensajes**
3. *(inferido)* Se pueden leer mensajes y escribir nuevos ("Escribe un mensaje")

#### Procedimiento 7: Alerta de Emergencia (p. 12)
1. Tocar el ícono ⚠ de la barra inferior
2. Aparece "¿Deseas enviar alerta de emergencia?"
3. **"Enviar"** para confirmar o **"Cancelar"** para descartar
4. Uso indicado: situaciones de peligro o para pedir apoyo

### 2.6 Reglas de Negocio (auditadas)

> [!IMPORTANT]
> **Corrección v1.1:** la v1.0 listaba 9 "reglas de negocio" sin distinguir su origen. Varias eran inferencias. La lista original se conserva en §16.3.

| ID | Regla | Clasificación | Evidencia / Observación |
|----|-------|---------------|-------------------------|
| R01 | Al ingresar a la app aparece NO DISPONIBLE | **Documentada** (para el caso mostrado) | p. 3. *Que sea siempre el estado inicial* → **pendiente** |
| R02 | NO DISPONIBLE = no recibir servicios (ej.: almuerzo 2 pm, dormir 8 pm) | **Documentada** | p. 3. Las horas son ejemplos, no reglas |
| R03 | Disponible = recibir servicios | **Documentada** | p. 5 |
| R04 | Servicio de Calle = servicios que se dan por la calle | **Documentada** | p. 5, p. 8 |
| R05 | Existen exactamente tres estados | **Inferida** | PARTE 1 menciona tres; no afirma que no haya otros |
| R06 | Solo en Disponible se reciben viajes del sistema | **Inferida** | Se deduce de R02/R03 |
| R07 | En Servicio de Calle el precio se acuerda con el pasajero antes de iniciar | **Documentada** (como ejemplo) | p. 8 |
| R08 | Al finalizar, la app muestra un precio sugerido | **Documentada** | p. 10 |
| R09 | Relación entre precio acordado (S/ 12 en el ejemplo) y precio sugerido (S/ 6.50); cuál se cobra; si es editable | **Pendiente de validación** | Los ejemplos de p. 8 y p. 10 no corresponden necesariamente al mismo viaje |
| R10 | Moneda: soles (S/) | **Documentada** | p. 6, p. 10 |
| R11 | Pago en efectivo | **Documentada** | p. 9, p. 10 ("EFECTIVO") |
| R12 | Pago con Yape | **Inferida** | Solo aparece el logo de Yape en una tarjeta (p. 6) |
| R13 | Significado de cada campo de la tarjeta de viaje (dos distancias, calificación del pasajero) | **Inferida** | Campos visibles; su significado no se explica |
| R14 | El chat es con la operadora | **Documentada** | p. 11 |
| R15 | Los mensajes "NAVE PARA…" son avisos de despacho | **Inferida** | Contenido visible, no explicado |
| R16 | La alerta de emergencia es para peligro o apoyo y requiere confirmación | **Documentada** | p. 12 |
| R17 | Finalizar un servicio requiere confirmación | **Documentada** (visual) | p. 13 muestra el diálogo |
| R18 | La barra inferior está presente en NO DISPONIBLE, lista de viajes y SERVICIO DE CALLE; en servicio en curso aparecen "A50" y "Chat Base" | **Documentada** (visual) | p. 3, 6, 8, 9. *Función de A50 / Chat Base* → **pendiente** |
| R19 | "SEMIRURAL PACHACUTEC" = zona; "1 Vehículo" = vehículos en la zona | **Inferida** | p. 6 |
| R20 | Función del menú hamburguesa | **Pendiente de validación** | Visible, no explicado (posiblemente en PARTES 2–4; no se asume) |

### 2.7 Elementos Visuales Clave

| Elemento | Color/Estilo | Significado |
|----------|-------------|-------------|
| Fondo rojo | ≈ `#FF2D1A` | Estado NO DISPONIBLE |
| Encabezado/tarjeta verde | ≈ `#22B530` | Lista de viajes / precio sugerido |
| Fondo azul | ≈ `#2A9BF5` | Estado SERVICIO DE CALLE |
| Recuadro rojo | Borde rojo grueso | Elemento a tocar (convención del material) |
| Flecha roja | Trazo rojo | Dirección / acción |
| Ícono verde (enchufe) | Circular verde | Opción Disponible |
| Ícono azul (persona) | Circular azul | Opción Servicio de Calle |
| Cara dormida | Blanca con ZZZ | NO DISPONIBLE |
| Estrella amarilla | ★ | Calificación |

> Los colores son aproximaciones visuales tomadas de las páginas renderizadas; **no** son una especificación oficial de Taxitel. (v1.0 indicaba valores genéricos `#E74C3C/#27AE60/#3498DB`.)

---

## 3. Requisitos Funcionales Iniciales

### RF-01: Módulos de Capacitación
- Menú de módulos; cada módulo corresponde a una PARTE del material original.
- Cada módulo se organiza en **procedimientos** (p. ej. "Cambiar estado") y cada procedimiento en **pasos**.
- Los módulos pueden completarse de forma independiente.

### RF-02: Visor de Pasos (Modo Capacitación)
- Cada paso muestra: **una o más** capturas originales, texto explicativo y resaltados.
- Navegación Anterior / Siguiente.

### RF-03: Resaltado Visual
- Los elementos clave se resaltan con overlays (recuadro, pulso, flecha, etiqueta) dibujados por la aplicación web sobre la captura.
- Se respeta la convención del material original (recuadros y flechas rojas), sin duplicar marcas ya incrustadas en la captura (ver §7.5).

### RF-04: Práctica guiada con hotspots (Modo Capacitación, opcional por paso)
- Un paso puede pedir "Toca el botón X". El usuario hace clic en una **zona rectangular sobre la imagen** (hotspot).
- Acierto → avanza; error → retroalimentación.
- **No es una simulación:** no hay estado de la app, solo la comprobación de un clic sobre una imagen estática.

### RF-05: Progreso
- Barra de progreso del módulo, indicador "paso X de N", módulos completados.

### RF-06: Revisión libre (Modo Capacitación)
- Tras completar un módulo, el usuario puede saltar a cualquier paso desde un índice.
- *Corrección v1.1:* en la v1.0, RF-06 se llamaba "Exploración libre". Se renombra para no confundirlo con el Modo Exploración (RF-08).

### RF-07: Responsive
- Móvil, tablet y escritorio. Las capturas deben verse claras en todos los tamaños.

### RF-08: Modo Exploración (fase posterior)
- Navegación libre por pantallas simuladas, botones interactivos y cambios de estado simulados. Ver §8.
- Se diseñará en detalle **después** de analizar las cuatro partes.

---

## 4. Requisitos No Funcionales

| ID | Requisito | Descripción |
|----|-----------|-------------|
| RNF-01 | Rendimiento | Carga inicial < 3 s en 4G; imágenes optimizadas y carga diferida |
| RNF-02 | Accesibilidad | Textos legibles, contraste suficiente, navegación por teclado, `alt` en capturas |
| RNF-03 | Sin autenticación propia | No hay login en la v1 (el acceso restringido, si se decide, se hace en la plataforma de alojamiento; ver DA-03) |
| RNF-04 | Contenido estático | Imágenes y datos servidos como archivos estáticos |
| RNF-05 | Idioma | Español (Perú) |
| RNF-06 | Compatibilidad | Chrome, Firefox, Safari, Edge actuales; Chrome Android prioritario |
| RNF-07 | Despliegue | Salida de compilación estática, independiente de la plataforma |
| RNF-08 | Trazabilidad | Cada captura publicada referencia documento y página de origen y es verificable contra el PDF (§7.6) |

---

## 5. Decisión Tecnológica

### 5.1 Comparación de arquitecturas (v1.0, se mantiene)

**Opción A — Angular SPA estática (sin backend)**

| Criterio | Evaluación |
|----------|-----------|
| Complejidad | Baja — un solo proyecto |
| Mantenimiento | Mínimo — archivos estáticos |
| Escalabilidad | Alta — CDN |
| Costos | \$0 en un plan gratuito que permita uso comercial (ver §12) |
| Facilidad de desarrollo | Alta — Angular CLI estándar |
| Necesidades reales | Cubre RF-01 a RF-08 |
| Compatibilidad con hosting estático | Total |

**Opción B — Angular + Spring Boot + PostgreSQL**

| Criterio | Evaluación |
|----------|-----------|
| Complejidad | Alta — dos proyectos, API, CORS |
| Mantenimiento | Dos entornos de despliegue |
| Costos | Servidor Java + base de datos con costo mensual (no cubiertos por Vercel ni Cloudflare Pages) |
| Necesidades reales | Solo se justifica con seguimiento centralizado, usuarios o reportes (no requeridos en v1) |

**Opción C — Angular + BaaS (Firebase/Supabase)**: solo tendría sentido con autenticación o datos dinámicos. No requerido en v1.

### 5.2 ✅ Decisión: OPCIÓN A — se mantiene

1. Todo el contenido de capacitación es estático (capturas, textos, secuencias).
2. Sin datos generados por usuarios que deban centralizarse.
3. Progreso en `localStorage` (con las limitaciones de §5.3).
4. Si en el futuro se requiere seguimiento centralizado, se añade un backend (Spring Boot + PostgreSQL) **sin reestructurar** el frontend: solo se reemplaza la implementación de `ProgressService`.

### 5.3 Limitaciones de localStorage (nuevo en v1.1)

| Limitación | Consecuencia práctica |
|------------|----------------------|
| El progreso pertenece al **navegador y dispositivo** | Si el conductor cambia de celular, usa otro navegador, modo incógnito o borra datos, pierde el progreso |
| **Sin seguimiento centralizado** | Taxitel no puede saber quién completó la capacitación |
| **Sin administración de usuarios** | No hay identidad: el progreso es anónimo |
| **Sin reportes centralizados** | No se pueden generar estadísticas de avance ni certificados verificables |
| **Sin sincronización entre dispositivos** | El avance en PC no aparece en el celular |
| Manipulable por el usuario | No sirve como evidencia de cumplimiento |

**Evaluación:** son **aceptables para la v1** si su objetivo es el **autoaprendizaje** de los conductores. **No son aceptables** si Taxitel necesita comprobar o certificar quién completó la capacitación. En ese caso se requiere una v2 con backend (Opción B), que debe justificarse con ese requisito concreto. → **Decisión DA-05.**

Mitigación técnica en v1: la clave de almacenamiento es versionada (`taxitel.progress.v1`) y `ProgressService` se define por interfaz, para poder sustituirlo por una implementación con API sin tocar componentes.

### 5.4 Versiones de Angular (corregido en v1.1)

> [!IMPORTANT]
> **Corrección:** la v1.0 recomendaba Angular CLI 19.x. Angular 19 ya no tiene soporte activo y su rango de Node.js no incluye Node 24. Se corrige a **Angular 22.3.x**.

**Verificación realizada el 2026-11-21** consultando el registro oficial de npm (`npm view`, sin instalar nada):

| Paquete | Dato verificado |
|---------|-----------------|
| `@angular/cli` dist-tag `latest` | **22.3.0** |
| `@angular/cli` dist-tag `next` | 22.3.0-rc.0 (no hay versión 23 en preparación) |
| `@angular/cli@22.3.0` engines | `node: ^22.22.3 \|\| ^24.15.0 \|\| >=26.0.0` · `npm: ^6.11.0 \|\| ^7.5.6 \|\| >=8.0.0` |
| `@angular/core@22.3.0` peerDependencies | `rxjs: ^6.5.3 \|\| ^7.4.0` · `zone.js: ~0.15.0 \|\| ~0.16.0` (opcional) |
| `@angular/compiler-cli@22.3.0` peerDependencies | `typescript: >=6.0 <6.1` |
| Otras líneas con soporte LTS | `v21-lts` = 21.2.30, `v20-lts` = 20.3.43 |

**Compatibilidad con el entorno**

| Entorno | Requisito Angular 22.3 | Resultado |
|---------|------------------------|-----------|
| Node.js 24.17.0 | `^24.15.0` | ✅ Compatible |
| npm 11.13.0 | `>=8.0.0` | ✅ Compatible |
| Windows | Soportado | ✅ |

**Versiones a utilizar (se fijarán al crear el proyecto)**

| Herramienta | Versión | Notas |
|-------------|---------|-------|
| Angular CLI / framework | **22.3.x** (rango `~22.3.0`) | Versión estable actual; con soporte activo |
| TypeScript | **6.0.x** | Exigido por `@angular/compiler-cli` 22.3 (`>=6.0 <6.1`); lo instala `ng new` |
| RxJS | **7.8.x** (o la 7.x que instale `ng new`) | Cumple `^7.4.0` |
| zone.js | No requerido | Proyecto *zoneless* (predeterminado en proyectos nuevos recientes; confirmar al ejecutar `ng new`) |

**Por qué no Angular 21:** está en fase LTS (solo correcciones de seguridad). Para un proyecto nuevo conviene la versión con soporte activo. Las fechas exactas de fin de soporte deben consultarse en https://angular.dev/reference/releases (las fechas encontradas en búsquedas provenían de fuentes secundarias y no se incluyen como dato confirmado).

**Forma de instalación recomendada (no ejecutada):** usar `npx @angular/cli@22.3 new ...` para crear el proyecto; así la versión del CLI queda fijada en `devDependencies` del proyecto. La instalación global (`npm i -g @angular/cli@22.3`) es opcional.

---

## 6. Herramientas Necesarias

| Herramienta | Versión | Propósito | Estado |
|-------------|---------|-----------|--------|
| Node.js | 24.17.0 | Runtime del CLI | ✅ Instalado |
| npm | 11.13.0 | Paquetes | ✅ Instalado |
| Git | 2.55.0.windows.3 | Control de versiones | ✅ Instalado (verificado 2026-11-21) |
| Angular CLI | 22.3.x | Framework | ⏳ Por instalar (requiere autorización) |
| Cuenta GitHub | — | Repositorio remoto (privado recomendado) | ⏳ Por configurar |
| Cuenta de alojamiento | — | Ver §12 | ⏳ Solo cuando se solicite el despliegue |
| `mupdf` (npm, solo herramienta de desarrollo) | 1.x | Extracción de imágenes desde PDF | ⚠️ Instalado temporalmente en la raíz durante la ejecución 1 (ver §16.2) |
| Java 21 | 21.0.12 | No se usa en esta arquitectura | ✅ Instalado (reserva) |
| PostgreSQL | — | No se usa en v1 | No requerido |
| Python | — | No requerido (las herramientas de extracción usan Node) | No instalado |

> [!NOTE]
> `mupdf` se distribuye con licencia **AGPL-3.0**. Es aceptable como herramienta local de desarrollo, pero **no debe incluirse en el bundle de la aplicación** ni en sus dependencias de ejecución. Vivirá en `tools/pdf-extract/` con su propio `package.json`.

---

## 7. Gestión de Imágenes (reescrito en v1.1)

### 7.1 Estado real de cada actividad

> [!WARNING]
> **Corrección:** la v1.0 decía "Renderizar cada página... a 150 DPI (ya realizado para PARTE 1)" y proponía 13 imágenes de producción, una por página. Lo único realizado es el **renderizado de páginas completas**. No se ha extraído, recortado ni optimizado ninguna captura individual. Además, la escala usada fue 2× = **144 DPI** (no 150), y hay **15 capturas de la app + 1 logo**, no 13.

| # | Actividad | Estado | Detalle |
|---|-----------|--------|---------|
| 1 | Renderizar páginas completas | ✅ Completado (solo análisis) | 13 PNG de 1440×810 px en `docs/scratch/parte1_pages/`. **No aptos para producción**: contienen el texto de la diapositiva y fondo |
| 2 | Extraer capturas individuales (imágenes incrustadas en el PDF) | ❌ Pendiente | No se sabe aún si cada captura es un objeto de imagen independiente ni su resolución nativa |
| 3 | Recortar capturas | ❌ Pendiente | Solo si la extracción directa no es posible o la imagen incrustada incluye elementos ajenos |
| 4 | Optimizar imágenes | ❌ Pendiente | |
| 5 | Identificar página de origen | ⚠️ Parcial | Inventario preliminar visual (§7.3). Sin IDs definitivos ni coordenadas en el PDF |
| 6 | Asociar capturas a pasos | ⚠️ Parcial | Propuesta de mapeo (§9.4). No existe aún el JSON |
| 7 | Configurar coordenadas de resaltado | ❌ Pendiente | Los valores de §9.2 son **ilustrativos** |
| 8 | Verificar si las marcas rojas están incrustadas en las capturas | ❌ Pendiente | Determina la estrategia de resaltado (§7.5) |

### 7.2 Diferencia entre las actividades

| Actividad | Qué es | Herramienta | Resultado |
|-----------|--------|-------------|-----------|
| Renderizar página | Rasterizar la diapositiva completa | `mupdf` (`page.toPixmap`) | Imagen de la diapositiva con texto, fondo y capturas |
| Extraer captura | Obtener el objeto de imagen original guardado dentro del PDF, con su resolución nativa | `mupdf` (recorrer imágenes de la página) | Captura sin texto de la diapositiva y sin pérdida de calidad |
| Recortar | Cortar un rectángulo de una página renderizada (alternativa si no hay objeto independiente) | Script con rectángulo en coordenadas del PDF | Captura derivada; se registra el rectángulo usado |
| Identificar | Asignar ID estable, página de origen y descripción | Manifiesto | Trazabilidad |
| Optimizar | Reducir peso para web (PNG optimizado o WebP) | Script de desarrollo | Archivo de producción |
| Coordenadas de resaltado | Rectángulos en % relativos a la captura final | Medición manual sobre la captura final | Datos en el JSON del módulo |

### 7.3 Inventario preliminar de capturas de PARTE 1 (por observación visual)

| ID propuesto | Pág. | Contenido | Marcas visibles en el render |
|--------------|------|-----------|------------------------------|
| `p1-pg01-logo` | 1 | Logo Taxitel (no es captura de la app) | — |
| `p1-pg02-a` | 2 | Escritorio Android con ícono "Conductor" | Recuadro rojo |
| `p1-pg03-a` | 3 | NO DISPONIBLE | Ninguna |
| `p1-pg04-a` | 4 | NO DISPONIBLE | Flecha + recuadro sobre ⇄ |
| `p1-pg04-b` | 4 | Diálogo "Cambiar estado" | Ninguna |
| `p1-pg05-a` | 5 | Diálogo "Cambiar estado" | Recuadro en "Disponible" |
| `p1-pg06-a` | 6 | Lista de viajes | Recuadros sobre las tarjetas |
| `p1-pg07-a` | 7 | Diálogo "Cambiar estado" | Flecha + recuadro en "Servicio de Calle" |
| `p1-pg08-a` | 8 | SERVICIO DE CALLE | Flecha + recuadro en "Iniciar servicio" |
| `p1-pg09-a` | 9 | Servicio en curso | Flecha + recuadro en "FINALIZAR" |
| `p1-pg10-a` | 10 | Precio sugerido | Recuadros, flechas y números "1", "2" manuscritos |
| `p1-pg11-a` | 11 | NO DISPONIBLE | Recuadro en 💬 |
| `p1-pg11-b` | 11 | Mensajes | Ninguna |
| `p1-pg12-a` | 12 | NO DISPONIBLE | Recuadro en ⚠ (se ven tiradores de selección en las esquinas: artefacto de edición) |
| `p1-pg12-b` | 12 | Pop-up de emergencia | Ninguna, pero es un **recorte parcial** (texto cortado: "¿Deseas envi…") |
| `p1-pg13-a` | 13 | Confirmación de finalización | Flecha + recuadro en "Sí, finalizar" |

**Observaciones:** p. 3, 4-a, 11-a y 12-a muestran la misma pantalla NO DISPONIBLE; si existe una versión limpia, puede reutilizarse con distintos resaltados. La validez de este inventario se confirmará en la extracción (Tarea 3.1).

### 7.4 Estructura de archivos de imágenes

```
content-source/                 ← NO se publica
├── pdf/                        ← PDFs originales (si se aprueba DA-08)
└── parte1/
    ├── masters/                ← capturas maestras PNG sin pérdida (extraídas o recortadas)
    ├── manifest.json           ← trazabilidad de cada captura
    └── review/                 ← hoja de revisión visual (render de página vs captura)

public/content/parte1/img/      ← SÍ se publica: versiones optimizadas de las maestras
```

### 7.5 Capturas con marcas rojas incrustadas

Si las marcas (recuadros, flechas, números) forman parte de los píxeles de la captura, superponer resaltados propios produciría marcas duplicadas o desalineadas. Política propuesta (DA-06):

1. **Preferir capturas limpias** (sin marcas) y dibujar los resaltados con la aplicación web.
2. Si solo existe la versión marcada, **usarla tal cual** y no superponer un resaltado duplicado; como mucho, una etiqueta o un pulso alineado con la marca existente.
3. **No retocar** los píxeles de las capturas originales (no borrar marcas, no repintar). Las únicas transformaciones permitidas son recorte y optimización/cambio de formato.

### 7.6 Verificación de correspondencia con el PDF original

Cada captura que llegue a producción debe poder comprobarse contra el PDF:

1. **Manifiesto** (`content-source/parteN/manifest.json`), una entrada por captura:
   ```json
   {
     "id": "p1-pg04-b",
     "sourceDocument": "PARTE_1.pdf",
     "sourcePdfSha256": "<hash del PDF original>",
     "page": 4,
     "method": "embedded | crop",
     "embeddedImageIndex": 1,
     "cropRectPdfPoints": null,
     "renderScale": null,
     "master": "content-source/parte1/masters/p1-pg04-b.png",
     "masterSha256": "<hash>",
     "output": "public/content/parte1/img/p1-pg04-b.webp",
     "width": 0, "height": 0,
     "annotationsBaked": "yes | no | unknown",
     "reviewedBy": null, "reviewedAt": null
   }
   ```
2. **Extracción reproducible:** el script de `tools/pdf-extract/` vuelve a extraer desde el PDF y compara el SHA-256 de cada maestra con el manifiesto. Cualquier diferencia falla la verificación.
3. **Derivación documentada:** el archivo de producción se genera desde la maestra con un comando fijo; el script verifica que cada archivo de `public/content/` tenga una maestra y una entrada en el manifiesto (sin huérfanos).
4. **Revisión visual humana:** una hoja HTML generada (render de la página junto a la captura recortada/extraída) es aprobada por el responsable técnico; se registran `reviewedBy` y `reviewedAt`.
5. **Prohibido:** imágenes generadas por IA, capturas rehechas o retocadas.

---

## 8. Modos de Funcionamiento (nuevo en v1.1)

### 8.1 Definición

| | **Modo Capacitación** | **Modo Exploración** |
|-|-----------------------|----------------------|
| Propósito | Enseñar procedimientos en orden | Practicar libremente |
| Contenido visual | Capturas originales del PDF | Pantallas simuladas (ver 8.3) |
| Navegación | Secuencial (Anterior / Siguiente) + índice | Libre, dirigida por las acciones del usuario |
| Interacción | Lectura; opcionalmente "toca el botón X" sobre un hotspot | Botones que cambian el estado simulado |
| Estado | Índice del paso actual + progreso | Máquina de estados de la app simulada (estado del conductor, servicio activo, diálogos abiertos) |
| Datos | `module.json`: procedimientos, pasos, capturas, resaltados | Grafo de pantallas y transiciones (a definir) |
| Progreso | Sí (pasos completados) | No necesariamente |
| Prioridad | **Primero (MVP)** | Después de analizar las 4 partes |

### 8.2 Hotspot ≠ simulación

- **Hotspot:** rectángulo invisible sobre una imagen estática. Lo único que hace es detectar si el clic cayó dentro. No hay estado de la app. Se usa en el Modo Capacitación (RF-04).
- **Simulación funcional:** la aplicación web mantiene un **estado** (p. ej. `NO_DISPONIBLE`), muestra la pantalla correspondiente y responde a acciones aplicando **transiciones** (p. ej. `cambiarEstado → diálogo abierto`). Requiere conocer las transiciones reales, y en PARTE 1 varias están **pendientes** (§2.4). Por eso el Modo Exploración no puede diseñarse correctamente todavía.

### 8.3 Opciones para el Modo Exploración (decisión diferida)

| Opción | Descripción | Ventajas | Riesgos |
|--------|-------------|----------|---------|
| **E1 — Prototipo navegable sobre capturas** | Cada pantalla es una captura original; los hotspots disparan transiciones de una máquina de estados | Usa las imágenes originales; mucho menos trabajo; reutiliza el motor de visualización | Faltan capturas para algunas combinaciones de estado; textos fijos |
| **E2 — UI reconstruida en HTML/CSS** | Se replican las pantallas de Taxitel como componentes | Estados dinámicos (precios, listas) | Mucho más trabajo; riesgo de divergir de la app real; contradice la preferencia por imágenes originales |

Recomendación preliminar: **E1**, a confirmar cuando se hayan analizado las cuatro partes (DA-04).

### 8.4 Componentes compartidos y específicos

| Componente / servicio | Capacitación | Exploración | Responsabilidad |
|-----------------------|:-----------:|:-----------:|-----------------|
| `ScreenCaptureComponent` | ✅ | ✅ (E1) | Mostrar una captura con escalado responsive y sistema de coordenadas en % |
| `HighlightOverlayComponent` | ✅ | ✅ (opcional) | Dibujar resaltados en % sobre la captura |
| `HotspotLayerComponent` | ✅ (práctica) | ✅ (E1, disparadores) | Zonas clicables; solo emite `hotspotClicked(id)`; no decide qué ocurre |
| `ContentService` | ✅ | ✅ | Cargar `modules.json` y `module.json` |
| Modelos (`Module`, `Step`, `Capture`, `Highlight`, `Hotspot`) | ✅ | Parcial | Tipos compartidos |
| `TrainingPlayerComponent` | ✅ | — | Orquestar pasos, progreso y práctica guiada |
| `StepViewer`, `InstructionPanel`, `StepNavigation`, `ProgressBar` | ✅ | — | Presentación del paso |
| `ProgressService` | ✅ | — | Persistencia del progreso |
| `ExplorerComponent`, `SimulationEngine` (máquina de estados) | — | ✅ | Futuro; diseño tras analizar las 4 partes |

El motor compartido (`engine/`) **no conoce** el modo en que se usa: recibe datos y emite eventos. La lógica de "qué pasa al tocar" vive en el componente del modo (`TrainingPlayer` o `Explorer`).

---

## 9. Arquitectura de Componentes y Datos (corregido en v1.1)

### 9.1 Diagrama de componentes

```mermaid
graph TD
    APP["AppComponent"] --> SHELL["ShellComponent (header + router-outlet)"]
    SHELL --> HOME["HomeComponent /"]
    SHELL --> LIST["ModuleListComponent /modulos"]
    SHELL --> PLAYER["TrainingPlayerComponent /capacitacion/:moduleId/paso/:n"]
    SHELL -.-> EXPL["ExplorerComponent /explorar (futuro)"]

    PLAYER --> NAV["StepNavigationComponent"]
    PLAYER --> PROG["ProgressBarComponent"]
    PLAYER --> VIEWER["StepViewerComponent"]
    VIEWER --> INSTR["InstructionPanelComponent"]
    VIEWER --> CAP["ScreenCaptureComponent (engine)"]
    CAP --> HL["HighlightOverlayComponent (engine)"]
    CAP --> HS["HotspotLayerComponent (engine)"]
    EXPL -.-> CAP

    PLAYER --> CS["ContentService"]
    PLAYER --> PS["ProgressService"]
    LIST --> CS
    LIST --> PS
```

### 9.2 Responsabilidades y ubicación de la lógica

| Pieza | Responsabilidad | Dónde vive la lógica |
|-------|----------------|----------------------|
| `ShellComponent` | Header (logo, título del módulo) y contenedor de rutas | Presentación |
| `HomeComponent` | Bienvenida y acceso a módulos | Presentación |
| `ModuleListComponent` | Lista de módulos con estado (no iniciado / en curso / completado) | Lee `ContentService` y `ProgressService` |
| `TrainingPlayerComponent` | Lee `moduleId` y `n` de la ruta; mantiene el paso actual (signals); marca pasos completados; resuelve hotspots de práctica | **Única fuente de verdad del flujo de capacitación** |
| `StepViewerComponent` | Distribuye 1–N capturas y el panel de instrucciones | Presentación |
| `InstructionPanelComponent` | Título, instrucción, consejos, referencia de origen (doc/página) | Presentación |
| `StepNavigationComponent` | Botones Anterior/Siguiente; emite eventos | Presentación (sin estado propio) |
| `ProgressBarComponent` | Barra y "paso X de N" | Presentación |
| `ScreenCaptureComponent` | Imagen con relación de aspecto fija y capa de coordenadas en % | Motor compartido |
| `HighlightOverlayComponent` | Recuadros, pulsos, flechas y etiquetas en % | Motor compartido (posición por CSS, sin cálculos en servicio) |
| `HotspotLayerComponent` | Zonas clicables accesibles (`button` con `aria-label`) | Motor compartido; solo emite eventos |
| `ContentService` | Carga y cachea JSON desde `/content/` | Servicio |
| `ProgressService` | Interfaz `ProgressStore` + implementación `LocalStorageProgressStore` | Servicio |

**Correcciones respecto a v1.0:**
- Se eliminan `NavigationService` y `HighlightService`: la navegación entre pasos se resuelve con la ruta y el estado del `TrainingPlayer`; las posiciones en % se aplican con CSS. Menos abstracciones, misma funcionalidad.
- `InteractiveZoneDirective` se reemplaza por `HotspotLayerComponent` (necesita renderizar elementos accesibles, no solo escuchar clics).
- `TrainingDataService` se renombra `ContentService` (también lo usará el Modo Exploración).
- El paso actual va en la URL (`/paso/:n`): permite recargar, compartir enlace y usar el botón Atrás del navegador.

### 9.3 Modelo de datos

**`public/content/modules.json`** (índice)
```json
[
  { "id": "parte1", "title": "Uso básico del aplicativo", "summary": "...",
    "source": "PARTE_1.pdf", "contentUrl": "/content/parte1/module.json", "status": "published" },
  { "id": "parte2", "title": "PARTE 2", "status": "pending" }
]
```

**`public/content/parte1/module.json`**
```json
{
  "id": "parte1",
  "schemaVersion": 1,
  "title": "Uso básico del aplicativo",
  "source": { "document": "PARTE_1.pdf", "pages": 13 },
  "procedures": [
    { "id": "cambiar-estado", "title": "Cambiar de estado" }
  ],
  "steps": [
    {
      "id": "p1-s03",
      "procedureId": "cambiar-estado",
      "title": "Botón para cambiar de estado",
      "instruction": "Toca el botón naranja del centro para cambiar tu estado.",
      "tips": [],
      "source": { "document": "PARTE_1.pdf", "page": 4 },
      "captures": [
        {
          "imageId": "p1-pg04-a",
          "src": "/content/parte1/img/p1-pg04-a.webp",
          "alt": "Pantalla NO DISPONIBLE con el botón de cambiar estado",
          "width": 0, "height": 0,
          "highlights": [
            { "id": "h1", "kind": "pulse",
              "rect": { "x": 40, "y": 86, "w": 20, "h": 12 },
              "label": "Cambiar estado" }
          ],
          "hotspots": [
            { "id": "z1", "rect": { "x": 40, "y": 86, "w": 20, "h": 12 },
              "ariaLabel": "Botón cambiar estado", "correct": true }
          ]
        }
      ],
      "practice": { "prompt": "Toca el botón para cambiar de estado", "successMessage": "¡Correcto!" }
    }
  ]
}
```

- Coordenadas `rect` en **porcentaje** respecto de la captura final (0–100), origen arriba-izquierda. *Los valores anteriores son ilustrativos.*
- `captures` es una lista: un paso puede mostrar una o dos capturas (p. ej. p. 4, 11 y 12). *Corrección: la v1.0 permitía una sola imagen por paso.*
- `practice` es opcional. Sin `practice`, los hotspots no se muestran.
- `width`/`height` reales se completan tras la extracción (evitan saltos de diseño).
- **Ubicación:** `public/content/` (Angular 17+ genera la carpeta `public/` para recursos estáticos). *Corrección: la v1.0 usaba `src/assets/`.*

### 9.4 Propuesta de mapeo PARTE 1 → procedimientos y pasos (preliminar)

| Procedimiento | Pasos (página de origen) |
|---------------|--------------------------|
| Introducción | Portada del módulo (p. 1) — pantalla de inicio, no cuenta como paso |
| 1. Abrir la aplicación | p. 2 → p. 3 |
| 2. Cambiar de estado | p. 4 → p. 5 → p. 7 |
| 3. Ver viajes disponibles | p. 6 |
| 4. Servicio de calle y finalización | p. 8 → p. 9 → p. 10 → p. 13 |
| 5. Chat con la operadora | p. 11 |
| 6. Alerta de emergencia | p. 12 |

Propuesta: 12 pasos. **Reordena** p. 13 inmediatamente después de p. 10 (conservando su página de origen) — DA-07.

### 9.5 Separación contenido / presentación

- El contenido (textos, capturas, resaltados) vive solo en `public/content/`.
- Los componentes no contienen textos de capacitación ni rutas de imágenes.
- Añadir una parte = añadir su carpeta de contenido + entrada en `modules.json`. **No se modifica código**, salvo que el análisis de la parte demuestre una necesidad nueva, que se documentará como cambio de arquitectura (§11).

---

## 10. Estructura de Carpetas del Proyecto (corregida en v1.1)

```
APLICATIVO/
├── docs/
│   ├── ARQUITECTURA_BASE.md
│   ├── PROGRESO.md
│   └── scratch/                     ← análisis temporal (no se versiona; regenerable)
├── content-source/                  ← fuentes de contenido, no publicadas
│   ├── pdf/                         ← PDFs originales (si se aprueba DA-08)
│   └── parte1/
│       ├── masters/
│       ├── manifest.json
│       └── review/
├── tools/
│   └── pdf-extract/                 ← scripts Node + mupdf (package.json propio)
│       ├── package.json
│       ├── extract.mjs              ← extracción/recorte de capturas → masters + manifest
│       ├── optimize.mjs             ← masters → public/content/.../img
│       ├── verify.mjs               ← verificación contra el PDF (§7.6)
│       └── validate-content.mjs     ← valida module.json (IDs, imágenes existentes, rects 0–100)
├── public/
│   ├── favicon.ico
│   └── content/
│       ├── modules.json
│       └── parte1/
│           ├── module.json
│           └── img/
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.scss
│   ├── styles/
│   │   ├── _tokens.scss             ← colores, tipografía, espaciado
│   │   └── _mixins.scss
│   └── app/
│       ├── app.config.ts
│       ├── app.routes.ts
│       ├── app.ts                   ← (nombre según genere Angular 22)
│       ├── core/
│       │   ├── models/              ← module.model.ts, step.model.ts, capture.model.ts
│       │   └── services/            ← content.service.ts, progress.service.ts
│       ├── engine/                  ← motor visual compartido
│       │   ├── screen-capture/
│       │   ├── highlight-overlay/
│       │   └── hotspot-layer/
│       ├── layout/
│       │   └── shell/
│       └── features/
│           ├── home/
│           ├── module-list/
│           ├── training/
│           │   ├── training-player/
│           │   ├── step-viewer/
│           │   ├── instruction-panel/
│           │   ├── step-navigation/
│           │   └── progress-bar/
│           └── exploration/         ← futuro (Fase 5)
├── angular.json
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

> [!WARNING]
> En la raíz existen hoy `package.json`, `package-lock.json` y `node_modules/` creados en la ejecución 1 para los scripts de extracción (`pdf-parse`, `mupdf`). **Deben eliminarse o trasladarse a `tools/pdf-extract/` antes de crear el proyecto Angular** (Tarea 0.2), o entrarán en conflicto con `ng new`. `pdf-parse` no se usará.

---

## 11. Estrategia para Incorporar las 4 Partes

| Etapa | Acción | Responsable | Estado |
|-------|--------|-------------|--------|
| 1 | Analizar PARTE 1 y diseñar arquitectura | Opus | ✅ Completado |
| 1b | Auditoría de arquitectura (v1.1) | Opus | ✅ Completado — pendiente de aprobación |
| 2 | Analizar PARTE 2 | Opus | ⏳ Pendiente (tras aprobación) |
| 3 | Analizar PARTE 3 | Opus | ⏳ Pendiente |
| 4 | Analizar PARTE 4 | Opus | ⏳ Pendiente |
| 5 | Ajustar arquitectura con los hallazgos (v1.x) | Opus | ⏳ Pendiente |
| 6 | Fase 0–3 de implementación (base + motor + PARTE 1) | Sonnet | ⏳ Requiere autorización |
| 7 | Contenido PARTES 2–4 reutilizando el motor | Sonnet | ⏳ Pendiente |
| 8 | Diseño e implementación del Modo Exploración | Opus → Sonnet | ⏳ Pendiente |
| 9 | Despliegue (solo cuando se solicite) | — | ⏳ Pendiente |

> El orden entre "analizar PARTES 2–4" e "implementar Fases 0–3" lo decide el responsable técnico. Ambos caminos son compatibles: el motor de capacitación no depende de las partes pendientes.

**Regla de cambio de arquitectura:** si una parte requiere un tipo de paso o resaltado nuevo, se documenta en este archivo (sección de control de cambios) con motivo y alternativa, y se aprueba antes de implementarse. Sonnet no modifica la arquitectura por iniciativa propia.

---

## 12. Alojamiento (reescrito en v1.1)

> [!CAUTION]
> **Corrección:** la v1.0 proponía Vercel Hobby como despliegue de desarrollo y pruebas. Según las condiciones de Vercel, el plan Hobby es solo para uso **personal y no comercial**, y Vercel define uso comercial como cualquier despliegue usado para el beneficio económico de cualquier persona que participe en el proyecto, **incluido un empleado o consultor pagado que escribe el código**. Una capacitación para los conductores de una empresa de taxis es uso comercial. **Vercel Hobby queda descartado para Taxitel**, incluidas las vistas previas para el cliente.

### 12.1 Comparación

| Criterio | Vercel Hobby | Vercel Pro | Cloudflare (plan gratuito: Pages o Workers Static Assets) |
|----------|-------------|-----------|------------------------------------------------|
| Uso comercial | ❌ No permitido | ✅ Permitido | ✅ Las condiciones del plan gratuito no prohíben el uso comercial (a confirmar en el texto legal vigente antes de desplegar) |
| Costo | \$0 | **\$20 por usuario con permiso de despliegue / mes** (incluye \$20 de crédito de uso) | **\$0** para sitios estáticos |
| Ancho de banda / solicitudes estáticas | 100 GB/mes, 1 M solicitudes CDN/mes | Incluido en el crédito; luego bajo demanda | Solicitudes de recursos estáticos **ilimitadas** |
| Compilaciones | 100 despliegues/día; 1 a la vez | Más altos | 500 compilaciones/mes; 1 a la vez; 20 min máx. |
| Límites de archivos | 100 MB por archivo | — | 20 000 archivos por sitio; 25 MiB por archivo |
| Angular | Detección nativa | Detección nativa | Compatible (SPA estática) |
| SPA (rutas a `index.html`) | `rewrites` en `vercel.json` | Igual | Pages: automático si no hay `404.html`; Workers: `not_found_handling = "single-page-application"` |
| Acceso restringido | No incluido | Protección de despliegues (según plan) | Cloudflare Access (Zero Trust, gratuito para equipos pequeños; a confirmar) |
| Si se excede | Se pausa | Cobro bajo demanda | Estáticos sin cargo; funciones con cuota diaria (no se usan) |

Uso estimado de Taxitel: una SPA de menos de 10 MB, con pocos cientos de conductores. Encaja con holgura en cualquiera de las opciones gratuitas que permitan uso comercial.

### 12.2 ✅ Recomendación

1. **Producción y vistas previas para Taxitel: Cloudflare, plan gratuito**, con **Workers Static Assets** (opción que Cloudflare recomienda para proyectos nuevos) o **Pages** (sigue con soporte). Costo esperado: **\$0**.
2. **Alternativa si se exige Vercel:** Vercel Pro, con un único usuario con permiso de despliegue (≈ \$20/mes, ≈ \$240/año).
3. **Vercel Hobby:** solo aceptable para experimentos personales sin relación con Taxitel; no para este proyecto.
4. **Diseño portable:** la compilación produce archivos estáticos en `dist/<proyecto>/browser/`, sin código específico de una plataforma. Cambiar de proveedor implica solo un archivo de configuración (`wrangler.jsonc` o `vercel.json`).

> [!NOTE]
> Antes del primer despliegue (solo cuando se solicite), se volverán a revisar las condiciones vigentes de la plataforma elegida.

### 12.3 Fuentes oficiales consultadas (2026-11-21)

- Angular — versiones y compatibilidad: https://angular.dev/reference/versions · calendario de versiones: https://angular.dev/reference/releases
- Registro npm (`npm view @angular/cli`, `@angular/core`, `@angular/compiler-cli`) — datos de §5.4
- Vercel — uso justo / uso comercial: https://vercel.com/docs/limits/fair-use-guidelines · plan Hobby: https://vercel.com/docs/plans/hobby · precios: https://vercel.com/pricing · condiciones: https://vercel.com/legal/terms
- Cloudflare — límites de Pages: https://developers.cloudflare.com/pages/platform/limits/ · Workers Static Assets: https://developers.cloudflare.com/workers/static-assets/ · planes: https://www.cloudflare.com/plans/developer-platform/ · condiciones: https://www.cloudflare.com/terms/

> Las búsquedas se hicieron con resúmenes web. Los datos de Angular se confirmaron directamente en el registro npm. Los de Vercel y Cloudflare deben releerse en las páginas anteriores antes del despliegue.

---

## 13. Riesgos

| # | Riesgo | Mitigación |
|---|--------|-----------|
| R1 | Usar un plan que prohíbe el uso comercial | Cloudflare gratuito o Vercel Pro (§12) |
| R2 | Imágenes pesadas | Optimización (WebP/PNG), `width`/`height` declarados, carga diferida |
| R3 | PARTES 2–4 requieren tipos de paso nuevos | Motor genérico + regla de cambio de arquitectura (§11) |
| R4 | Coordenadas de resaltado imprecisas | Coordenadas en % sobre la captura final; validación automática de rangos; revisión visual |
| R5 | Capturas con marcas rojas incrustadas → resaltados duplicados | Política §7.5; verificación en Tarea 3.1 |
| R6 | Presentar inferencias como reglas | Clasificación §2.4 / §2.6; validación con Taxitel (DA-11) |
| R7 | Pérdida de progreso (localStorage) | Aceptado para v1 (DA-05); interfaz sustituible |
| R8 | Conflicto entre las herramientas temporales de la raíz y `ng new` | Tarea 0.2 |
| R9 | Exposición pública de material interno (capturas con direcciones y mensajes reales) | Decidir acceso público o restringido (DA-03) |
| R10 | Licencia AGPL de `mupdf` | Solo como herramienta local en `tools/`; nunca en el bundle |

---

## 14. Plan de Tareas para Sonnet (reordenado en v1.1)

**Reglas generales para el implementador**
- Implementar **solo** tareas aprobadas, en orden. No pasar a la fase siguiente sin superar su **puerta de validación**.
- No añadir dependencias, librerías de UI ni cambios de arquitectura sin registrarlo y justificarlo en este documento.
- Convenciones: componentes *standalone*, *signals* para el estado, control de flujo `@if/@for`, `ChangeDetectionStrategy.OnPush`, TypeScript estricto, SCSS propio (sin librería de UI), animaciones con CSS.
- Pruebas unitarias con el ejecutor que configure `ng new` en Angular 22 (se confirmará al crear el proyecto). Sin e2e automatizado en el MVP: lista de verificación manual.
- Ningún texto de capacitación ni ruta de imagen dentro de los componentes.

### Fase 0 — Preparación del entorno *(requiere autorización explícita)*

#### Tarea 0.1: Verificación del entorno
- **Objetivo:** Confirmar versiones antes de instalar.
- **Archivos:** `docs/PROGRESO.md`.
- **Responsabilidades:** Ejecutar `node -v`, `npm -v`, `git --version`, `npm view @angular/cli@22.3 version`.
- **Comportamiento esperado:** Node ≥ 24.15, npm ≥ 8, Git disponible, Angular 22.3.x publicado.
- **Pruebas:** Salida de los comandos registrada.
- **Criterios de aceptación:** Versiones anotadas en PROGRESO; ninguna incompatibilidad.

#### Tarea 0.2: Reubicar herramientas de extracción
- **Objetivo:** Dejar la raíz libre para Angular.
- **Archivos:** `tools/pdf-extract/package.json`, `tools/pdf-extract/*.mjs`; eliminar `package.json`, `package-lock.json`, `node_modules/` de la raíz; eliminar `docs/scratch/extract-pdf.js` (obsoleto, usa `pdf-parse`).
- **Responsabilidades:** Trasladar `extract-pdf.mjs` y `render-pages.mjs`; instalar `mupdf` solo dentro de `tools/pdf-extract/`.
- **Comportamiento esperado:** `node tools/pdf-extract/render-pages.mjs` sigue funcionando desde su carpeta.
- **Pruebas:** Ejecutar el renderizado y comparar el número de páginas (13).
- **Criterios de aceptación:** Raíz sin `package.json`/`node_modules`; scripts operativos en `tools/`.

#### Tarea 0.3: Crear el proyecto Angular
- **Objetivo:** Proyecto Angular 22.3 en la raíz de `APLICATIVO/`.
- **Archivos:** `angular.json`, `package.json`, `tsconfig*.json`, `src/`, `public/`.
- **Responsabilidades:** `npx @angular/cli@22.3 new taxitel-capacitacion --directory . --style=scss --ssr=false --routing` (ajustar flags a las opciones vigentes del CLI 22; no usar SSR).
- **Comportamiento esperado:** `ng serve` en `localhost:4200`; `ng build` genera `dist/taxitel-capacitacion/browser/`.
- **Pruebas:** `ng build` y `ng test` sin errores.
- **Criterios de aceptación:** Versiones en `package.json`: Angular ~22.3, TypeScript ~6.0, RxJS ^7.x; `docs/` intacto.

#### Tarea 0.4: Git y GitHub
- **Objetivo:** Control de versiones.
- **Archivos:** `.gitignore` (incluye `node_modules/`, `dist/`, `docs/scratch/`, `tools/pdf-extract/node_modules/`).
- **Responsabilidades:** `git init`, primer commit, crear repositorio **privado** en GitHub y subir (cuando el responsable lo indique).
- **Comportamiento esperado:** Historial limpio con el commit inicial.
- **Pruebas:** `git status` limpio; `git log` muestra el commit.
- **Criterios de aceptación:** Repositorio remoto creado; sin archivos de `scratch` ni `node_modules`.

**🚧 Puerta 0:** el responsable técnico confirma el entorno.

### Fase 1 — Estructura base

#### Tarea 1.1: Modelos de datos
- **Objetivo:** Tipos TypeScript del §9.3.
- **Archivos:** `src/app/core/models/module.model.ts`, `step.model.ts`, `capture.model.ts`.
- **Responsabilidades:** `ModuleIndexEntry`, `TrainingModule`, `Procedure`, `Step`, `Capture`, `Highlight`, `Hotspot`, `Rect`, `SourceRef`.
- **Comportamiento esperado:** Compilan en modo estricto; reflejan exactamente §9.3.
- **Pruebas:** Prueba unitaria que tipa un objeto de ejemplo.
- **Criterios de aceptación:** Sin `any`; campos opcionales según §9.3.

#### Tarea 1.2: ContentService
- **Objetivo:** Cargar el contenido estático.
- **Archivos:** `src/app/core/services/content.service.ts` (+ spec); `public/content/modules.json` y `public/content/demo/module.json` (módulo de prueba con una imagen de muestra, marcado como no publicable).
- **Responsabilidades:** `getModules()`, `getModule(id)`, con caché; error claro si el módulo no existe.
- **Comportamiento esperado:** Devuelve datos tipados.
- **Pruebas:** Con `HttpTestingController`: carga correcta, caché (una sola petición), id inexistente.
- **Criterios de aceptación:** Pruebas en verde.

#### Tarea 1.3: ProgressService
- **Objetivo:** Persistir progreso.
- **Archivos:** `src/app/core/services/progress.service.ts` (+ spec).
- **Responsabilidades:** Interfaz `ProgressStore`; implementación `localStorage` con clave `taxitel.progress.v1`; `markStepCompleted`, `getModuleProgress`, `isModuleCompleted`, `reset`; tolerar `localStorage` no disponible o JSON corrupto.
- **Comportamiento esperado:** El progreso sobrevive a la recarga.
- **Pruebas:** Escritura/lectura, datos corruptos, almacenamiento no disponible.
- **Criterios de aceptación:** Pruebas en verde; ningún componente accede directamente a `localStorage`.

#### Tarea 1.4: Shell, rutas y páginas base
- **Objetivo:** Navegación de la aplicación.
- **Archivos:** `app.routes.ts`, `layout/shell/`, `features/home/`, `features/module-list/`, `styles/_tokens.scss`.
- **Responsabilidades:** Rutas `/`, `/modulos`, `/capacitacion/:moduleId/paso/:n` (carga diferida), ruta comodín → `/`; la lista muestra módulos `published` y los `pending` como "Próximamente".
- **Comportamiento esperado:** Navegación entre vistas; header con logo.
- **Pruebas:** Pruebas de rutas; renderizado de la lista con datos simulados.
- **Criterios de aceptación:** Diseño responsive a 360 px, 768 px y 1280 px.

**🚧 Puerta 1:** revisión de la estructura base.

### Fase 2 — Motor del Modo Capacitación (con el módulo `demo`)

#### Tarea 2.1: ScreenCaptureComponent + HighlightOverlayComponent
- **Objetivo:** Mostrar captura con resaltados.
- **Archivos:** `src/app/engine/screen-capture/`, `src/app/engine/highlight-overlay/`.
- **Responsabilidades:** Imagen con `width`/`height` y `alt`; capa posicionada en %; tipos `box`, `pulse`, `arrow`, `label`; respetar `prefers-reduced-motion`.
- **Comportamiento esperado:** Los resaltados se mantienen alineados al redimensionar.
- **Pruebas:** Unitarias (estilos calculados a partir de `rect`); revisión visual en 3 tamaños.
- **Criterios de aceptación:** Desalineación nula al cambiar el ancho de la ventana.

#### Tarea 2.2: HotspotLayerComponent
- **Objetivo:** Zonas clicables para la práctica guiada.
- **Archivos:** `src/app/engine/hotspot-layer/`.
- **Responsabilidades:** Botones transparentes posicionados en % con `aria-label`; emite `hotspotClicked(id)`; sin lógica de acierto/error.
- **Comportamiento esperado:** Clic y teclado (Tab/Enter) disparan el evento.
- **Pruebas:** Emisión del evento con clic y con teclado.
- **Criterios de aceptación:** Accesible por teclado; no contiene lógica de modo.

#### Tarea 2.3: TrainingPlayerComponent
- **Objetivo:** Orquestar el módulo.
- **Archivos:** `src/app/features/training/training-player/`.
- **Responsabilidades:** Leer `moduleId` y `n` de la ruta; validar el rango; paso actual con signals; marcar el paso como completado al avanzar; evaluar la práctica (`correct`) y mostrar retroalimentación; pantalla final del módulo.
- **Comportamiento esperado:** URL y paso siempre sincronizados; recargar conserva el paso.
- **Pruebas:** Navegación, límites (primer/último paso), `n` inválido, práctica correcta/incorrecta.
- **Criterios de aceptación:** Pruebas en verde.

#### Tarea 2.4: StepViewer, InstructionPanel, StepNavigation, ProgressBar
- **Objetivo:** Presentación del paso.
- **Archivos:** `src/app/features/training/step-viewer/`, `instruction-panel/`, `step-navigation/`, `progress-bar/`.
- **Responsabilidades:** 1–2 capturas lado a lado (apiladas en móvil); instrucción, consejos y "Fuente: PARTE_1.pdf, pág. N"; Anterior/Siguiente (deshabilitados en los extremos); "Paso X de N".
- **Comportamiento esperado:** Componentes de presentación sin estado propio.
- **Pruebas:** Entradas/salidas de cada componente.
- **Criterios de aceptación:** Responsive; teclado (flechas ← →) opcional y documentado.

#### Tarea 2.5: Índice de pasos y revisión libre
- **Objetivo:** RF-06.
- **Archivos:** `src/app/features/training/` (índice dentro del player).
- **Responsabilidades:** Índice agrupado por procedimiento; reglas de salto según DA-09.
- **Comportamiento esperado:** Tras completar el módulo, cualquier paso es accesible.
- **Pruebas:** Reglas de salto antes y después de completar.
- **Criterios de aceptación:** Coincide con la decisión DA-09.

**🚧 Puerta 2:** el responsable técnico prueba el motor con el módulo `demo`.

### Fase 3 — Contenido de PARTE 1

#### Tarea 3.1: Extracción de capturas y manifiesto
- **Objetivo:** Obtener las capturas originales con trazabilidad.
- **Archivos:** `tools/pdf-extract/extract.mjs`, `content-source/parte1/masters/`, `content-source/parte1/manifest.json`.
- **Responsabilidades:** Enumerar las imágenes incrustadas por página; extraerlas sin pérdida; si no es posible, recortar del render indicando el rectángulo; determinar `annotationsBaked`; calcular SHA-256.
- **Comportamiento esperado:** Una maestra por captura del inventario §7.3 (ajustado si la extracción revela diferencias, documentándolo).
- **Pruebas:** Ejecutar dos veces → mismos hashes.
- **Criterios de aceptación:** Manifiesto completo; diferencias con §7.3 informadas al arquitecto.

#### Tarea 3.2: Optimización y hoja de revisión
- **Objetivo:** Imágenes para producción y revisión visual.
- **Archivos:** `tools/pdf-extract/optimize.mjs`, `public/content/parte1/img/`, `content-source/parte1/review/index.html`.
- **Responsabilidades:** Generar versiones optimizadas sin otras transformaciones que formato/compresión; hoja HTML "página renderizada vs captura".
- **Comportamiento esperado:** Cada imagen de producción < 200 KB salvo justificación.
- **Pruebas:** `verify.mjs` sin errores ni huérfanos.
- **Criterios de aceptación:** Hoja de revisión aprobada por el responsable técnico (`reviewedBy` en el manifiesto).

#### Tarea 3.3: `module.json` de PARTE 1
- **Objetivo:** Datos de capacitación.
- **Archivos:** `public/content/parte1/module.json`, `public/content/modules.json`.
- **Responsabilidades:** Procedimientos y pasos según §9.4 aprobado; textos fieles al PDF y redactados en lenguaje sencillo, sin añadir reglas inferidas como hechos; coordenadas de resaltado medidas sobre las capturas finales.
- **Comportamiento esperado:** El módulo aparece publicado y se recorre completo.
- **Pruebas:** `validate-content.mjs` (IDs únicos, imágenes existentes, `rect` dentro de 0–100, `source.page` válida).
- **Criterios de aceptación:** Validación sin errores; revisión de textos por el responsable técnico.

#### Tarea 3.4: Verificación integral de PARTE 1
- **Objetivo:** Validar antes de continuar.
- **Archivos:** `docs/PROGRESO.md` (lista de verificación).
- **Responsabilidades:** Recorrer todos los pasos en móvil y escritorio; comprobar resaltados, textos, referencias de origen y progreso.
- **Comportamiento esperado:** Sin errores en consola; resaltados alineados.
- **Pruebas:** Lista de verificación manual + `ng test` + `ng build`.
- **Criterios de aceptación:** Aprobación explícita del responsable técnico.

**🚧 Puerta 3:** PARTE 1 aprobada. Se elimina el módulo `demo` de `modules.json`.

### Fase 4 — PARTES 2, 3 y 4 (una a la vez)
Para cada parte: análisis (Opus) → aprobación → Tareas equivalentes a 3.1–3.4 (Sonnet) → aprobación. **Se reutiliza el motor sin reconstruir componentes**; cualquier extensión del motor requiere un cambio de arquitectura aprobado (§11).

### Fase 5 — Modo Exploración
Diseño (Opus) tras analizar las cuatro partes y validar las transiciones pendientes; implementación (Sonnet) en tareas a definir.

### Fase 6 — Pulido y despliegue
Accesibilidad, rendimiento, configuración de la plataforma elegida y despliegue **solo cuando se solicite**.

---

## 15. Información de los PDFs

| Documento | Archivo subido | Páginas | Tamaño | Estado |
|-----------|----------------|---------|--------|--------|
| PARTE 1 (`PARTE_1.pdf`) | `media_1795206377310_cea06a59.pdf` | 13 | 831.5 KB | ✅ Analizado |
| PARTE 2 (`Parte_2_ok.pdf`) | `media_1795206377310_188e6014.pdf` | 12 | 715.7 KB | ⏳ Pendiente |
| PARTE 3 (`PARTE_3_ok.pdf`) | `media_1795206377486_3a325359.pdf` | 20 | 1,445.3 KB | ⏳ Pendiente |
| PARTE 4 (`PARTE_4_ok.pdf`) | `media_1795206377306_eb2768be.pdf` | 6 | 259.5 KB | ⏳ Pendiente |

Los archivos están en la carpeta de adjuntos de Antigravity (fuera del proyecto). Para que la extracción sea reproducible conviene copiarlos a `content-source/pdf/` (DA-08).

---

## 16. Historial de Decisiones y Correcciones

### 16.1 Decisiones de la v1.0 y su estado tras la auditoría

| ID | Decisión original (v1.0) | Corrección realizada (v1.1) | Motivo técnico | Nueva decisión recomendada | Estado |
|----|--------------------------|-----------------------------|----------------|---------------------------|--------|
| DT-01 | Angular SPA estática sin backend | Ninguna; se ratifica | Contenido estático; sin requisito de seguimiento centralizado | Se mantiene | ⏳ Pendiente de aprobación |
| DT-02 | Datos en JSON en `src/assets/data/` | Ubicación → `public/content/`; un `module.json` por parte | Angular 17+ usa `public/` para estáticos; un archivo por parte simplifica la carga | JSON en `public/content/` | ⏳ Pendiente de aprobación |
| DT-03 | Progreso en localStorage | Se documentan limitaciones; interfaz sustituible | Requisito de transparencia | localStorage en v1 con interfaz `ProgressStore` | ⏳ DA-05 |
| DT-04 | Imágenes como assets estáticos | Añadidos maestras, manifiesto y verificación | Trazabilidad con el PDF | §7 | ⏳ Pendiente de aprobación |
| DT-05 | Motor de capacitación genérico | Separado en motor compartido (`engine/`) + modos | Evitar mezclar hotspots con simulación | §8 | ⏳ Pendiente de aprobación |
| DT-06 | Vercel Hobby para desarrollo | Descartado para Taxitel | Uso comercial prohibido en Hobby | Cloudflare gratuito; alternativa Vercel Pro | ⏳ DA-02 |

### 16.2 Correcciones adicionales de la v1.1

| ID | Original (v1.0) | Corrección | Motivo |
|----|-----------------|-----------|--------|
| C-01 | Angular CLI 19.x | Angular 22.3.x, TS 6.0.x, RxJS 7.x | 19 sin soporte activo; Node 24 requiere Angular ≥ 20; verificado en npm |
| C-02 | Renderizado a "150 DPI" | 144 DPI (escala 2×) | Valor real del script |
| C-03 | "Ya realizado" el paso 1 de imágenes; 13 imágenes de producción | Solo renderizado; 15 capturas + 1 logo pendientes de extraer | Precisión del estado |
| C-04 | Diagrama de estados con transiciones no documentadas | Transiciones clasificadas (§2.4) | No presentar inferencias como hechos |
| C-05 | 9 reglas de negocio sin clasificar | 20 reglas clasificadas (§2.6) | Ídem |
| C-06 | `NavigationService`, `HighlightService` | Eliminados | Lógica innecesariamente dispersa |
| C-07 | `InteractiveZoneDirective` y "Modo simulación" en Fase 4 | `HotspotLayerComponent` para práctica guiada; simulación → Modo Exploración (Fase 5) | Un hotspot no es una simulación |
| C-08 | Un paso = una imagen | Un paso = 1–N capturas | Las páginas 4, 11 y 12 tienen dos capturas |
| C-09 | Tareas sin pruebas en varias entradas; sin preparación del entorno; sin puertas | Fase 0, seis campos en cada tarea, puertas de validación, módulo `demo` | Coherencia del plan |
| C-10 | Estructura de carpetas sin `tools/` ni `content-source/` | Añadidas | Separar herramientas y fuentes del bundle |
| C-11 | — | Se registra que en la ejecución 1 se instalaron `pdf-parse` y `mupdf` con npm en la raíz del proyecto para leer los PDF | Transparencia: fue una instalación local no prevista en las restricciones de esa ejecución; se trasladará a `tools/` (Tarea 0.2) |
| C-12 | RF-06 "Exploración libre" | Renombrado "Revisión libre" | Evitar confusión con el Modo Exploración |

### 16.3 Contenido original reemplazado (conservado como referencia)

**Diagrama de estados v1.0** (contiene transiciones no documentadas):
```
NoDisponible → Disponible / ServicioCalle (Cambiar estado)
Disponible → NoDisponible (Cambiar estado)          ← no documentado
Disponible → ServicioEnCurso (Seleccionar viaje)    ← no documentado
ServicioCalle → NoDisponible (Cambiar estado)       ← no documentado
ServicioCalle → ServicioEnCurso (Iniciar servicio)
ServicioEnCurso → CompletarServicio (Finalizar)
CompletarServicio → ConfirmarFinalizar (Completar servicio)   ← inferido
ConfirmarFinalizar → NoDisponible (Sí, finalizar)   ← no documentado
ConfirmarFinalizar → CompletarServicio (Cancelar)   ← inferido
```

**Reglas de negocio v1.0:** (1) estado inicial NO DISPONIBLE; (2) 3 estados; (3) solo se reciben viajes en Disponible; (4) en Servicio de Calle se negocia con el pasajero; (5) precios en soles; (6) pagos Efectivo y Yape; (7) precio sugerido al finalizar; (8) alerta de emergencia como mecanismo de seguridad; (9) los viajes muestran origen, destino, zona, distancia, calificación y precio. → Reclasificadas en §2.6.

**Decisiones pendientes v1.0:** D1 esquema de colores · D2 PWA · D3 recorte vs página completa · D4 animaciones CSS vs librería · D5 Vercel vs Cloudflare · D6 audio. → Integradas en §17.

---

## 17. DECISIONES PENDIENTES DE APROBACIÓN DEL RESPONSABLE TÉCNICO

| ID | Decisión | Recomendación del arquitecto | Opciones |
|----|----------|------------------------------|----------|
| **DA-01** | Versión de Angular | **Angular 22.3.x** (`~22.3.0`), TypeScript 6.0.x, RxJS 7.x, *zoneless*, sin SSR | Angular 21 LTS (no recomendado para un proyecto nuevo) |
| **DA-02** | Alojamiento | **Cloudflare plan gratuito** (Workers Static Assets o Pages) | Vercel Pro (\$20/mes por usuario) · Vercel Hobby **no válido** para Taxitel |
| **DA-03** | Visibilidad del sitio | Decidir si será **público** o de **acceso restringido** (las capturas muestran direcciones y mensajes reales) | Público · Restringido con Cloudflare Access |
| **DA-04** | Prioridad y enfoque de modos | **Modo Capacitación primero**; Modo Exploración diseñado tras las 4 partes, enfoque preliminar **E1** (prototipo navegable sobre capturas) | E2 (UI reconstruida) |
| **DA-05** | Alcance del progreso en v1 | **localStorage aceptado** para autoaprendizaje, sin reportes ni seguimiento centralizado | Si Taxitel exige comprobar quién completó la capacitación → backend en v2 |
| **DA-06** | Política de capturas con marcas incrustadas | Preferir limpias; usar marcadas sin duplicar resaltados; **no retocar originales** | Permitir retoque (no recomendado) |
| **DA-07** | Orden didáctico de PARTE 1 | Mover p. 13 después de p. 10, conservando la referencia a la página | Respetar el orden del PDF |
| **DA-08** | PDFs originales en el repositorio | Copiarlos a `content-source/pdf/` en repositorio **privado** | No versionarlos (extracción menos reproducible) |
| **DA-09** | Navegación en Modo Capacitación | Anterior/Siguiente libres; índice para saltar solo a pasos visitados; todo libre tras completar | Orden estricto · Todo libre siempre |
| **DA-10** | Librería de UI y animaciones | Sin librería de UI (SCSS propio); animaciones CSS | Angular Material |
| **DA-11** | Validación de reglas con Taxitel | Validar T05, T09, T11, T17, R09, R12, R19, R20 antes de diseñar el Modo Exploración | Esperar a PARTES 2–4 por si las aclaran |
| **DA-12** | Limpieza de herramientas temporales en la raíz | Ejecutar Tarea 0.2 al preparar el entorno | — |
| **DA-13** | Mapeo de PARTE 1 en procedimientos (§9.4) | Aprobar 6 procedimientos y 12 pasos | Ajustar |
| **DA-14** | Esquema visual (ex D1) | Colores de marca del logo Taxitel (rojo, verde, gris) sobre fondo claro | Otro |
| **DA-15** | PWA y audio (ex D2, D6) | **Aplazar** a después del MVP | Incluir en MVP |
| **DA-16** | Orden de trabajo siguiente | Analizar PARTE 2 antes de implementar | Preparar entorno e implementar Fases 0–3 en paralelo con el análisis |

---

*Documento v1.1 — 2026-11-21. Pendiente de aprobación por el responsable técnico. La implementación con Sonnet no está autorizada.*
