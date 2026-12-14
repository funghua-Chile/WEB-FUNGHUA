# Restaurant Fung Hua (丰华酒楼) — Sitio Web & Carta Digital

Aplicación web para **Restaurant Fung Hua (丰华酒楼)** en Antofagasta, Chile, con carta actualizada, secciones de historia/métricas/galería, ubicación y horarios, y panel de administración protegido para gestionar contenidos y carta.

## Información del Restaurante

* **Nombre:** Restaurant Fung Hua (`丰华酒楼`)
* **Dirección:** Av. Bernardo O'Higgins 1308, Antofagasta (Esquina Avelino Contardo 901)
* **Teléfonos:** `+56 9 4754 4800` / `55 237 4196`
* **WhatsApp:** `56947544800`
* **Instagram:** `@funghua_antofagasta` (`https://www.instagram.com/funghua_antofagasta/`)
* **Sitio web:** `https://www.funghua.cl/`
* **Horarios de atención:**
  * Lunes a Viernes: `12:30 – 16:00` · `19:00 – 23:00`
  * Sábado: `12:30 – 23:00` (Horario continuado)
  * Domingo: `12:30 – 17:00`

## Configuración y Archivos Clave

* `index.html`: Define idioma (`es-CL`), metadatos SEO, etiquetas Open Graph (`og:image` apuntando a `https://www.funghua.cl/og-funghua.jpg` de 1200×630 px), Twitter Cards, datos estructurados JSON-LD (`Restaurant`) y enlaces a Google Fonts (`Oswald`, `Plus Jakarta Sans` y `Material Symbols Outlined`).
* `public/og-funghua.jpg`: Imagen pública utilizada para vistas previas al compartir el enlace y como referencia de ícono/imagen principal.
* `public/robots.txt`: Permite el rastreo de `/` y bloquea `/admin`, declarando `Sitemap: https://www.funghua.cl/sitemap.xml`.
* `public/sitemap.xml`: Incluye las rutas públicas principales (`https://www.funghua.cl/` y `https://www.funghua.cl/galeria`).
* `vercel.json`: Configura las reglas de reescritura (`rewrites`) para el fallback de SPA en Vercel hacia `/index.html` (excluyendo `/api/`).
* `src/config/restaurant.config.js`: Centraliza `RESTAURANT_CONFIG` (`brand`, `contact`, `schedule`, `defaultSiteContent`, `storageKeys` y `adminAccess`).
* `src/index.css`: Define los tokens de tema, tipografías (`Oswald` en encabezados/títulos y `Plus Jakarta Sans` en cuerpo), utilidades de `.material-symbols-outlined` y animaciones.

## Pasos de Actualización y Despliegue

1. **Actualizar archivos estáticos y `index.html`**
   * Verifica que `public/og-funghua.jpg`, `public/robots.txt` y `public/sitemap.xml` existan en la carpeta `public/`.
   * Asegúrate de que `index.html` incluya las fuentes `Oswald`, `Plus Jakarta Sans` y `Material Symbols Outlined` para evitar que los íconos se muestren como texto recortado.
2. **Configurar SPA fallback en Vercel (`vercel.json`)**
   * Crea o revisa `vercel.json` en la raíz del proyecto para que rutas como `/galeria` o `/admin` carguen `/index.html` al recargar directamente.
3. **Desplegar en Vercel**
   * Sube los cambios al repositorio o despliega el proyecto en Vercel y comprueba `https://www.funghua.cl/`, `https://www.funghua.cl/galeria`, `https://www.funghua.cl/robots.txt`, `https://www.funghua.cl/sitemap.xml` y `https://www.funghua.cl/og-funghua.jpg`.
4. **Google Search Console**
   * Verifica el dominio `funghua.cl` mediante registro DNS (`TXT` con `google-site-verification=...` en el gestor DNS de Vercel, ya que el dominio `.cl` delega sus DNS a Vercel).
   * Envía `sitemap.xml` en **Sitemaps** y solicita indexación en **Inspección de URLs** para `https://www.funghua.cl/` y `https://www.funghua.cl/galeria` (evitando solicitar `/admin`, bloqueada en `robots.txt`).
5. **Google Business Profile**
   * Reclama o administra la ficha existente de **Restaurant Fung Hua** (`Av. Gral. Bernardo O'Higgins 1308, Antofagasta`) desde la cuenta de Google correspondiente en lugar de crear duplicados, completa el enlace `https://www.funghua.cl/`, horarios, teléfonos y fotos, y completa el proceso de verificación solicitado por Google.

## Variables de Entorno y Notas de Mantenimiento

* `VITE_ADMIN_PASSCODE`: Clave de acceso para el panel administrativo (si no se define, usa el valor por defecto configurado en `src/config/restaurant.config.js`).
* Al actualizar la imagen de Open Graph (`og-funghua.jpg`) o metadatos sociales, ten en cuenta que WhatsApp y otras plataformas pueden mantener en caché vistas previas anteriores por un tiempo.
* No elimines el registro `TXT` de verificación de Google Search Console en los DNS de Vercel mientras necesites mantener la propiedad verificada.