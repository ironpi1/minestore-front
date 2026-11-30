import { fireEvent, screen } from '@testing-library/react';
import ProductCard from '../../../components/organisms/ProductCard';
import { useCart } from '../../../hooks/useCart';
import { renderWithProviders } from '../../test-utils';

const product = {
  id: 7,
  nombre: 'Espada de diamante',
  descripcion: 'Arma poderosa',
  categoria: 'Combate',
  imagen: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=',
  precio_esmeraldas: 15,
  stock: 3,
};

function CartCount() {
  const { totalItems } = useCart();
  return <span data-testid="cart-count">{totalItems}</span>;
}

describe('ProductCard', () => {
  it('renders product details, price, and sold badge when present', () => {
    renderWithProviders(
      <ProductCard product={{ ...product, unitsSold: 4 }} />
    );

    expect(screen.getByRole('img', { name: product.nombre })).toBeTruthy();
    expect(screen.getByText(product.descripcion)).toBeTruthy();
    expect(screen.getByText('$15')).toBeTruthy();
    expect(screen.getByText('4 vendidos')).toBeTruthy();
  });

  it('adds an available product to the cart', () => {
    renderWithProviders(
      <>
        <ProductCard product={product} />
        <CartCount />
      </>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Agregar al carrito' }));
    expect(screen.getByTestId('cart-count').textContent).toBe('1');
  });

  it('disables adding a product with no stock', () => {
    renderWithProviders(<ProductCard product={{ ...product, stock: 0 }} />);

    expect(screen.getByRole('button', { name: 'Agotado' }).disabled).toBe(true);
  });
});
