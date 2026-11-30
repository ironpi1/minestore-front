import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../../routes/ProtectedRoute';
import { renderWithProviders } from '../test-utils';

const routes = (
  <Routes>
    <Route path="/" element={<p>Pagina de inicio</p>} />
    <Route path="/login" element={<p>Pantalla de login</p>} />
    <Route
      path="/admin"
      element={(
        <ProtectedRoute adminOnly>
          <p>Contenido admin</p>
        </ProtectedRoute>
      )}
    />
    <Route
      path="/ventas"
      element={(
        <ProtectedRoute allowedRoles={['ADMIN', 'VENDEDOR']}>
          <p>Contenido ventas</p>
        </ProtectedRoute>
      )}
    />
  </Routes>
);

describe('ProtectedRoute', () => {
  it('redirects to login when there is no session', () => {
    renderWithProviders(routes, { route: '/admin' });
    expect(screen.getByText('Pantalla de login')).toBeTruthy();
  });

  it('redirects a non-admin user to the home page', () => {
    renderWithProviders(routes, {
      route: '/admin',
      auth: { token: 'test-token', userId: 2, role: 'CLIENTE' },
    });
    expect(screen.getByText('Pagina de inicio')).toBeTruthy();
  });

  it('allows an admin to access the admin route', () => {
    renderWithProviders(routes, {
      route: '/admin',
      auth: { token: 'test-token', userId: 1, role: 'ADMIN' },
    });
    expect(screen.getByText('Contenido admin')).toBeTruthy();
  });

  it('allows a seller to access sales', () => {
    renderWithProviders(routes, {
      route: '/ventas',
      auth: { token: 'test-token', userId: 3, role: 'VENDEDOR' },
    });
    expect(screen.getByText('Contenido ventas')).toBeTruthy();
  });

  it('blocks a client from accessing sales', () => {
    renderWithProviders(routes, {
      route: '/ventas',
      auth: { token: 'test-token', userId: 2, role: 'CLIENTE' },
    });
    expect(screen.queryByText('Contenido ventas')).toBeNull();
    expect(screen.getByText('Pagina de inicio')).toBeTruthy();
  });
});
