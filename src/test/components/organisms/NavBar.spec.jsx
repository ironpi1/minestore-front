import { screen } from '@testing-library/react';
import NavBar from '../../../components/organisms/NavBar';
import { renderWithProviders } from '../../test-utils';

describe('NavBar', () => {
  it('shows registration and login links to visitors', () => {
    renderWithProviders(<NavBar />);

    expect(screen.getByRole('link', { name: 'Registro' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toBeTruthy();
  });

  it('hides registration and shows logout for authenticated users', () => {
    renderWithProviders(<NavBar />, {
      auth: { token: 'test-token', userId: 2, role: 'CLIENTE' },
    });

    expect(screen.queryByRole('link', { name: 'Registro' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeTruthy();
  });

  it('shows the sales link to sellers but not the admin link', () => {
    renderWithProviders(<NavBar />, {
      auth: { token: 'test-token', userId: 3, role: 'VENDEDOR' },
    });

    expect(screen.getByRole('link', { name: 'Ventas' })).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'Administración' })).toBeNull();
  });
});
