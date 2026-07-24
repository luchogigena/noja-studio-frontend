import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        catalogo: resolve(__dirname, 'catalogo.html'),
        login: resolve(__dirname, 'login.html'),
        registro: resolve(__dirname, 'registro.html'),
        admin: resolve(__dirname, 'admin.html'),
        producto: resolve(__dirname, 'producto.html'),
        misCompras: resolve(__dirname, 'mis-compras.html'),
        carrito: resolve(__dirname, 'carrito.html'),
      },
    },
  },
});