import { fireEvent, screen, within } from '@testing-library/react';
import CartDrawer from '../../../components/organisms/CartDrawer';
import { useCart } from '../../../hooks/useCart';
import { renderWithProviders } from '../../test-utils';

const product = {
  id: 8,
  nombre: 'Pico de hierro',
  imagen: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=',
  precio_esmeraldas: 6,
  stock: 4,
};

function CartControls() {
  const { addItem, openCart } = useCart();

  return (
    <>
      <button type="button" onClick={openCart}>Abrir carrito de prueba</button>
      <button type="button" onClick={() => addItem(product)}>Agregar producto de prueba</button>
    </>
  );
}

function renderCart() {
  return renderWithProviders(
    <>
      <CartControls />
      <CartDrawer />
    </>
  );
}

describe('CartDrawer', () => {
  it('shows the empty cart message', () => {
    renderCart();
    fireEvent.click(screen.getByRole('button', { name: 'Abrir carrito de prueba' }));

    expect(screen.getByText('Tu carrito está vacío.')).toBeTruthy();
  });

  it('shows an item and updates its quantity', () => {
    renderCart();
    fireEvent.click(screen.getByRole('button', { name: 'Agregar producto de prueba' }));

    const quantityGroup = screen.getByRole('group', { name: 'Cantidad' });
    expect(screen.getByText(product.nombre)).toBeTruthy();
    fireEvent.click(within(quantityGroup).getByRole('button', { name: 'Agregar uno' }));
    expect(within(quantityGroup).getByText('2')).toBeTruthy();
  });

  it('removes an item and returns to the empty state', () => {
    renderCart();
    fireEvent.click(screen.getByRole('button', { name: 'Agregar producto de prueba' }));
    fireEvent.click(screen.getByRole('button', { name: 'Quitar' }));

    expect(screen.getByText('Tu carrito está vacío.')).toBeTruthy();
  });
});
