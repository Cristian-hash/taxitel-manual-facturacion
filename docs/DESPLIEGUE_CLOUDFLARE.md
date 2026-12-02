# Taxitel Capacitación — Guía de Despliegue en Cloudflare Workers Static Assets

> **Estado actual:** Preparado y verificado localmente en modo SPA estático. **No desplegado aún** hasta habilitar **Cloudflare Access / Zero Trust (`DA-03`)**.

---

## 1. Arquitectura y Artefacto Exacto de Publicación

- **Plataforma objetivo (`DA-02`):** Cloudflare Workers con **Static Assets** en el plan gratuito (`$0 USD/mes`, solicitudes estáticas gratuitas e ilimitadas, hasta `20 000` archivos y `25 MiB` por archivo).
- **Carpeta exacta de publicación:** `./dist/taxitel-capacitacion/browser`
- **Contenido incluido en `./dist/taxitel-capacitacion/browser`:**
  - `index.html`, `robots.txt`, `_headers`, `favicon.ico`
  - Bundles JS/CSS compilados (`main-*.js`, `styles-*.css`, chunks *lazy*)
  - `content/modules.json` y `content/parte1..4/module.json` (`5` archivos JSON)
  - `content/parte1..4/img/*.webp` (`61` capturas WebP anonimizadas)
- **Excluido del artefacto publicado:** `content-source/` (PDF originales y `61` maestras PNG sin anonimizar), `tools/` (`mupdf`), `docs/` y `docs/scratch/`.

### Archivos de configuración en el repositorio

- **[`wrangler.jsonc`](../wrangler.jsonc):**
  - `"name": "taxitel-capacitacion"`
  - `"compatibility_date": "2026-12-02"`
  - `"preview_urls": false` *(evita URLs de preview abiertas antes de configurar Access)*
  - `"assets.directory": "./dist/taxitel-capacitacion/browser"`
  - `"assets.not_found_handling": "single-page-application"` *(sirve `/index.html` con HTTP `200` para recargas o enlaces directos a `/modulos`, `/capacitacion/*` y `/exploracion` sin producir errores `404`)*
- **[`public/_headers`](../public/_headers):**
  - Angular copia este archivo a `./dist/taxitel-capacitacion/browser/_headers`.
  - Aplica `X-Robots-Tag: noindex, nofollow, noarchive`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` y `X-Frame-Options: DENY`.

---

## 2. Comandos de Validación, Build y Deploy (CLI Local)

> **Importante (`DA-03`):** no ejecutes `npx wrangler deploy` para uso externo sin haber activado primero **Cloudflare Access**. Tampoco guardes API tokens ni secretos en archivos del proyecto o en Git.

1. **Validar contenido, pruebas y compilar para producción:**
   ```bash
   npm run validate:content
   node --test tools/pdf-extract/validate-content.test.mjs
   npx ng test --watch=false
   npm run build
   ```
2. **Autenticarse en Cloudflare de forma interactiva (una sola vez en tu equipo):**
   ```bash
   npx wrangler login
   ```
3. **Desplegar activos estáticos (solo tras configurar Cloudflare Access):**
   ```bash
   npx wrangler deploy
   ```

---

## 3. Seguridad Obligatoria: Cloudflare Access / Zero Trust (`DA-03`)

`public/robots.txt` (`Disallow: /`), `<meta name="robots">` y `X-Robots-Tag` son únicamente medidas anti-indexación para buscadores; **no restringen el acceso**. Antes de exponer cualquier URL externa:

1. Ingresa al **Cloudflare Dashboard** → **Zero Trust** → **Access** → **Applications** (o desde **Workers & Pages** → tarjeta de protección de Access).
2. Crea una aplicación **Self-hosted** para cubrir la aplicación completa y todas sus rutas:
   - Dominio del Worker asignado por Cloudflare: `taxitel-capacitacion.<tu-subdominio>.workers.dev` (y tu dominio corporativo personalizado si lo agregas).
   - Ruta: **`/*`** *(asegura `/`, `/modulos`, `/capacitacion/*`, `/exploracion` y todos los archivos bajo `/content/*`)*.
3. Si en el futuro habilitas `"preview_urls": true` en `wrangler.jsonc`, activa también en **Workers & Pages** la opción **Protect all Workers** / **Preview deployments** con Cloudflare Access para que ninguna URL de vista previa quede pública.
4. Define una política **Allow** restringida exclusivamente al personal autorizado de Taxitel (por ejemplo, correos autorizados o OTP por correo corporativo).
5. Verifica en una ventana de incógnito que acceder a `https://taxitel-capacitacion.<tu-subdominio>.workers.dev/content/modules.json` y a `https://taxitel-capacitacion.<tu-subdominio>.workers.dev/` exige autenticación en Cloudflare Access antes de entregar el contenido.

---

## 4. Pasos Manuales para Conectar GitHub (Workers Builds)

Cuando el Responsable Técnico autorice crear el repositorio remoto **privado** (`DA-08`):

1. Crea un repositorio **privado** en GitHub y verifica que **no** contenga archivos excluidos:
   - Deben seguir en `.gitignore` **siempre**: `content-source/`, `*.pdf` originales, `docs/scratch/` y `tools/pdf-extract/node_modules/`.
   - **Nota operativa sobre las WebP anonimizadas (`public/content/parte1..4/img/`):** actualmente `.gitignore` excluye esas carpetas durante la etapa local. Si usas **GitHub Workers Builds** (que compila en la nube clonando desde Git), el build remoto necesitará las `61` WebP anonimizadas presentes en el repositorio privado o provistas en el paso de compilación; para despliegue CLI local (`npm run build` + `npx wrangler deploy`) no hace falta cambiar `.gitignore`.
2. Conecta el remoto y sube `main` *(sin usar `git push --force`)*:
   ```bash
   git remote add origin <URL-DEL-REPO-PRIVADO>
   git push -u origin main
   ```
3. En el **Cloudflare Dashboard**:
   - Ve a **Workers & Pages** → **Create** → **Import a repository** (Workers Builds).
   - Selecciona el repositorio privado de GitHub y autoriza la GitHub App de Cloudflare.
   - Configura la rama de producción: **`main`**.
   - Configura el **Build command**: `npm run build`
   - Configura el **Deploy command**: `npx wrangler deploy`
   - Confirma que la ruta de origen raíz es `/` (donde reside [`wrangler.jsonc`](../wrangler.jsonc)).
4. Habilita **Cloudflare Access** sobre el Worker resultante (`/*` y *Preview URLs*) **antes** de compartir la URL del entorno productivo o de previsualización.

---

## 5. Checklist de Verificación Post-Despliegue (Con Access Activo)

- [ ] Acceder en incógnito sin sesión pide inicio de sesión de **Cloudflare Access** tanto en `/` como en `/content/modules.json`.
- [ ] Tras autenticarse, cargar `/`, `/modulos`, `/capacitacion/parte1/paso/1` y `/capacitacion/parte4/paso/6` con recarga (`F5`) devuelve HTTP `200` sin `404`.
- [ ] Las imágenes `.webp` y los `.json` de los `4` módulos cargan con HTTP `200` y `0` errores en consola.
- [ ] El progreso del conductor se conserva en `localStorage` (`taxitel.progress.v1`) al recargar la página.
