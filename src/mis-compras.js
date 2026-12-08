import './style.css';
import { apiFetch } from './api.js';

const accesoDenegado = document.getElementById('acceso-denegado');
const listaCompras = document.getElementById('lista-compras');

function estaLogueado() {
  return !!localStorage.getItem('token');
}

function formatearFecha(fechaISO) {
  const fecha = new Date(fechaISO);
  return fecha.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function crearFilaCompra(venta) {
  const div = document.createElement('div');
  div.className = 'bg-white rounded-lg shadow-sm p-4';

  // Un renglón por cada producto de la venta
  const renglones = venta.productos
    .map((item) => {
      const imagenUrl = item.producto?.imagen && item.producto.imagen.trim() !== ''
        ? item.producto.imagen
        : 'https://placehold.co/100x100/f5f5f4/a8a29e?text=Sin+imagen';

      return `
        <div class="flex items-center gap-4 py-2">
          <img src="${imagenUrl}" alt="${item.producto?.nombre || 'Producto'}" class="w-12 h-12 object-cover rounded-md" />
          <div class="flex-1">
            <p class="font-medium text-stone-800">${item.producto?.nombre || 'Producto eliminado'}</p>
            <p class="text-sm text-stone-500">${item.cantidad} x $${item.precioUnitario}</p>
          </div>
          <span class="text-stone-700">$${item.cantidad * item.precioUnitario}</span>
        </div>
      `;
    })
    .join('');

  div.innerHTML = `
    <div class="flex justify-between items-center border-b border-stone-100 pb-2 mb-2">
      <span class="text-sm text-stone-500">Compra del ${formatearFecha(venta.fecha || venta.createdAt)}</span>
      <span class="text-lg font-semibold text-stone-800">Total: $${venta.total}</span>
    </div>
    ${renglones}
  `;

  return div;
}


async function cargarMisCompras() {
  if (!estaLogueado()) {
    accesoDenegado.classList.remove('hidden');
    return;
  }

  try {
    const compras = await apiFetch('/ventas/mis-compras');

    if (compras.length === 0) {
      listaCompras.innerHTML = '<p class="text-stone-500">Todavía no hiciste ninguna compra.</p>';
      return;
    }

    compras.forEach((venta) => {
      listaCompras.appendChild(crearFilaCompra(venta));
    });
  } catch (error) {
    listaCompras.innerHTML = `<p class="text-red-600">${error.message}</p>`;
  }
}

cargarMisCompras();