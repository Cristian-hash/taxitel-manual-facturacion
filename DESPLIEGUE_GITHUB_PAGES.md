# Taxitel — Despliegue del Manual de Facturación en GitHub Pages

> **Manual independiente:** Esta rama (`manual-facturacion`) corresponde al **Manual de Facturación de Taxitel**, desplegado en su propio repositorio y URL independientes del Manual de Conductores (`taxitel-capacitacion-demo`).

---

## 1. Repositorios y URLs Independientes

| Manual | Repositorio GitHub | Remoto local | `baseHref` | URL de GitHub Pages | Clave `localStorage` |
|---|---|---|---|---|---|
| **Conductores** (intacto) | `Cristian-hash/taxitel-capacitacion-demo` | `origin` | `/taxitel-capacitacion-demo/` | `https://cristian-hash.github.io/taxitel-capacitacion-demo/` | `taxitel.progress.v1` |
| **Facturación** (nuevo) | `Cristian-hash/taxitel-manual-facturacion` | `facturacion` | `/taxitel-manual-facturacion/` | `https://cristian-hash.github.io/taxitel-manual-facturacion/` | `taxitel.facturacion.progress.v1` |

---

## 2. Adaptaciones Implementadas para el Manual de Facturación

1. **`baseHref` dedicado (`angular.json`):**
   - La configuración `"github-pages"` compila con `"baseHref": "/taxitel-manual-facturacion/"`, manteniendo `"production"` con `"/"` para ejecución local o alternativa en Cloudflare.
2. **Resolución dinámica de activos (`/content/...`):**
   - `src/app/core/utils/asset-url.util.ts` lee `<base href>` en `ContentService` y `ScreenCaptureComponent` para resolver los JSON e imágenes bajo `/taxitel-manual-facturacion/content/...` en GitHub Pages y `/content/...` en local.
3. **Compatibilidad SPA en recargas (`F5`) y enlaces directos:**
   - `scripts/prepare-gh-pages.mjs` lee `baseHref` desde `angular.json`, genera `.nojekyll` y `404.html` apuntando a `/taxitel-manual-facturacion`, y comprueba que todos los JSON e imágenes referenciadas existan en `dist/taxitel-capacitacion/browser`.
   - El script de arranque en `src/index.html` restaura la ruta limpia mediante `history.replaceState` antes de iniciar Angular Router.
4. **Aislamiento de progreso en `localStorage`:**
   - Como ambos sitios comparten el dominio `https://cristian-hash.github.io`, el Manual de Facturación usa la clave dedicada `taxitel.facturacion.progress.v1` para no interferir con el progreso del Manual de Conductores (`taxitel.progress.v1`).
5. **Validador adaptable (`scripts/validate-public-content.mjs`):**
   - Valida estructura, consistencia entre `modules.json` y cada `module.json`, existencia de todas las capturas, coordenadas de highlights/hotspots, unicidad de IDs y ausencia de credenciales sin bloquear el despliegue con conteos fijos del manual de conductores.

---

## 3. Comandos de Validación, Pruebas y Compilación

```bash
# Instalar dependencias exactas del lockfile
npm ci

# Validar integridad del contenido del manual
npm run validate:public

# Pruebas unitarias e integrales (Vitest)
npx ng test --watch=false

# Compilar para GitHub Pages (/taxitel-manual-facturacion/)
npm run build:gh-pages
```

---

## 4. Publicación Independiente desde Local

Para publicar futuros cambios del **Manual de Facturación** (sin tocar `origin` ni el Manual de Conductores):

```bash
git switch manual-facturacion
git push facturacion manual-facturacion:main
```

El workflow `.github/workflows/deploy-gh-pages.yml` en `Cristian-hash/taxitel-manual-facturacion` ejecuta automáticamente `npm ci`, `npm run validate:public`, `npx ng test --watch=false`, `npm run build:gh-pages` y el despliegue en GitHub Pages.

---

## 5. Materiales Pendientes del Contenido de Facturación

La infraestructura técnica, arquitectura visual Angular y despliegue independiente ya quedan operativos. Cuando se incorpore el material real del Manual de Facturación, reemplaza:

- `public/content/modules.json` (catálogo de módulos de facturación).
- `public/content/<modulo>/module.json` y `public/content/<modulo>/img/*` (procedimientos, pasos y capturas de facturación).
- Textos de portada/encabezado en `src/app/layout/shell/shell.component.html`, `src/app/features/home/home.component.html` y pruebas asociadas (`src/app/features/training/training-all-modules.spec.ts`).
- Fuentes documentales autorizadas (PDFs/imágenes originales) en `content-source/facturacion/` si deseas versionarlas en este repositorio (sin copiar PDFs innecesarios a `public/`).
