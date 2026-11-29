import api from './api';
import { SALES_ENDPOINT } from './endpoints';

const ORDERS_STORAGE_KEY = 'mine_orders';
export const ORDERS_UPDATED_EVENT = 'mine-orders-updated';

export async function createOrder({ userId, tipoId, metodoPagoId, metodoEnvioId, items, total }) {
  const detalles = items.map((item) => ({
    cantidad: item.cantidad,
    precioUnitario: item.precioUnitario,
    subtotal: item.cantidad * item.precioUnitario,
    producto: { id_producto: item.productId },
  }));

  const { data } = await api.post(SALES_ENDPOINT, {
    totalVenta: total,
    usuario: { id_usuario: userId },
    tipo: { id_tipo: Number(tipoId) },
    metodoPago: { id_metodo_pago: Number(metodoPagoId) },
    metodoEnvio: { id_metodo_envio: Number(metodoEnvioId) },
    detalles,
  });

  const savedOrder = { id: data.id_venta, items, total, createdAt: new Date().toISOString() };
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([savedOrder, ...getOrders()]));
  window.dispatchEvent(new Event(ORDERS_UPDATED_EVENT));

  return savedOrder;
}

export function getOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function getBestSellingProducts(products, limit = 3) {
  const soldByProduct = new Map();

  getOrders().forEach((order) => {
    if (!Array.isArray(order.items)) return;

    order.items.forEach((item) => {
      const productId = Number(item.productId);
      const quantity = Number(item.cantidad);
      if (!Number.isInteger(productId) || !Number.isFinite(quantity) || quantity <= 0) return;

      soldByProduct.set(
        productId,
        (soldByProduct.get(productId) || 0) + quantity
      );
    });
  });

  const productsById = new Map(products.map((product) => [Number(product.id), product]));

  return [...soldByProduct.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, limit)
    .flatMap(([productId, unitsSold]) => {
      const product = productsById.get(productId);
      return product ? [{ ...product, unitsSold }] : [];
    });
}
