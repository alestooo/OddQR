# OddQR — Free QR Code Studio · v1.0.0

A free and open-to-self-host browser-based QR design tool by Lsto Oddities.
Built with Astro, React, TypeScript, qrcode, jsQR, Simple Icons, fflate and jsPDF.

## Empezar en Windows / macOS / Linux

Requiere Node.js 20.19+ o 22.12+ y npm. Abre la carpeta en VS Code.

```bash
npm ci
npm run dev
```

Abre la dirección local que indique Astro (normalmente http://localhost:4321).

## Compilar y publicar en cualquier hosting estático

```bash
npm run build
npm run preview
```

Sube la carpeta `dist/` completa al directorio raíz de un hosting estático. El proyecto usa rutas desde la raíz del dominio. Para publicar en un subdirectorio, adapta las rutas base y el service worker. No necesita claves API, servidor ni base de datos. En producción, usa HTTPS para la cámara y las funciones PWA. Los planes gratuitos de hosting tienen sus propios límites.

## Funcionalidades

- 11 contenidos: URL, texto, Wi-Fi, WhatsApp, correo, teléfono, redes, ubicación, contacto, evento y SINPE informativo (no procesa pagos).
- QR estáticos, con colores, gradientes, formas, transparencia, margen, 19 iconos de marcas, imágenes de usuario, marcos, estilo reutilizable y comprobación automática.
- PNG/JPG (512–4096 px), SVG, PDF; hasta 100 QR por lote en ZIP.
- Lector de imágenes y cámara (requiere permiso). Sin apertura automática de enlaces leídos.
- Plantillas rápidas, guardado local voluntario, modos claro/oscuro e idiomas español/inglés.
- PWA: tras cargar y activar el service worker en HTTPS o localhost, puede funcionar sin conexión. La disponibilidad de instalación depende del navegador.

## Privacidad y lectura

Los contenidos e imágenes se procesan en el navegador. Los QR/plantillas que se guardan manualmente permanecen en localStorage del dispositivo, incluyendo datos sensibles si el usuario decide guardarlos. No se envían a un backend. El contenido de un QR se puede leer sin conocer esta aplicación. Siempre comprueba la lectura en el tamaño y material final de impresión. Los logotipos son marcas de sus respectivos titulares; OddQR no está afiliado a ellos.

## Version

1.0.0 — static QR design studio, reader, batch export, saved designs and offline PWA.
