# Noja Studio - Frontend

Frontend de Noja Studio, un emprendimiento de piezas artesanales en resina epoxi. Proyecto final de Aplicaciones Web II 

Sitio en producción: https://noja-studio.netlify.app
Backend / API: https://noja-studio-backend.onrender.com

Nota: el backend está en el plan gratuito de Render, así que si nadie lo usó en un rato "se duerme" y la primera petición puede tardar hasta 50 segundos en responder.

## Tecnologías

- Vite (JavaScript vanilla, sin frameworks)
- Tailwind CSS
- Consumo de la API mediante fetch

## Páginas

- `index.html` - landing de presentación
- `catalogo.html` - listado de productos
- `producto.html` - detalle de un producto
- `carrito.html` - carrito de compras
- `login.html` / `registro.html` - autenticación
- `mis-compras.html` - historial de compras del usuario
- `admin.html` - panel de administración (CRUD de productos, solo admin)

## Estructura del proyecto

```
src/
  api.js              módulo centralizado de peticiones a la API
  carrito.js          lógica de datos del carrito (localStorage)
  carrito-page.js     pantalla del carrito
  catalogo.js         lógica del catálogo
  login.js / registro.js
  admin.js            panel de administración
  producto.js         detalle de producto
  mis-compras.js      historial de compras
  landing.js          landing page
  style.css           entrada de Tailwind
```

## Cómo correrlo local

```
git clone https://github.com/luchogigena/noja-studio-frontend.git
cd noja-studio-frontend
npm install
```

Crear un `.env` con:

```
VITE_API_URL=http://localhost:3000/api
```

Y correr:

```
npm run dev
```

El backend tiene que estar corriendo en paralelo para que el frontend pueda consumir la API.

## Autenticación y roles

El login guarda un JWT en localStorage. Según el rol del usuario logueado (admin o cliente), la interfaz muestra u oculta secciones como el panel de administración. Esta validación en el frontend es solo una mejora de experiencia: la protección real de las rutas ocurre en el backend.

## Autor

Luciano Gigena