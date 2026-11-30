import { MemoryRouter } from 'react-router-dom';
import { render } from '@testing-library/react';
import { AuthProvider } from '../context/AuthProvider';
import { CartProvider } from '../context/CartProvider';

export function renderWithProviders(ui, { auth, route = '/' } = {}) {
  if (auth) {
    localStorage.setItem('mine_auth', JSON.stringify(auth));
  }

  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>
        <CartProvider>
          {ui}
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}
