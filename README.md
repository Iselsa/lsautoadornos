# LS AUTO ADORNOS

App web estática para mostrar al cliente y publicar en la web.

## Qué incluye

- Landing page responsive.
- Catálogo filtrable.
- Cotizador con enlace a WhatsApp.
- Galería de trabajos.
- Datos de contacto reales.
- Manifiesto PWA e iconos para instalación en móvil.
- Service worker básico para caché cuando esté publicada por HTTPS.
- Configuración para Netlify y Vercel.

## Probar localmente

```bash
npm run start
```

Luego abre:

```text
http://localhost:4173
```

También puede abrirse directamente con `index.html`, pero para probar PWA/service worker conviene usar servidor local.

## Subir a Netlify

1. Entra a Netlify.
2. Usa "Add new site" y luego "Deploy manually".
3. Arrastra esta carpeta completa.
4. Netlify publicará `index.html` automáticamente.

## Subir a Vercel

1. Crea un proyecto en Vercel.
2. Importa esta carpeta como proyecto estático.
3. Framework: Other.
4. Build command: dejar vacío.
5. Output directory: `.`.

## Subir a cualquier hosting cPanel

Sube todos estos archivos a `public_html`:

- `index.html`
- `styles.css`
- `app.js`
- `site.webmanifest`
- `sw.js`
- `robots.txt`
- carpeta `assets/`

## Datos actuales

- Teléfono/WhatsApp: `809 991 6169`
- WhatsApp link: `https://wa.me/18099916169`
- Dirección: `Av. Dr. Bernardo Correa y Cidrón 57, Santo Domingo, RD`

Cuando tengas Instagram, correo, TikTok, Facebook o Google Maps, se agregan en `index.html` y en los enlaces visibles.
