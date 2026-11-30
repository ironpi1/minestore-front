import { screen } from '@testing-library/react';
import { useAuth } from '../../hooks/useAuth';
import { renderWithProviders } from '../test-utils';

function SessionStatus() {
  const { isAuthenticated } = useAuth();
  return <p>{isAuthenticated ? 'Sesión activa' : 'Sesión cerrada'}</p>;
}

function makeToken(payload) {
  return `x.${btoa(JSON.stringify(payload))}.y`;
}

describe('AuthProvider', () => {
  it('clears the session when its token expires', async () => {
    const exp = Math.floor(Date.now() / 1000) + 3;
    renderWithProviders(
      <SessionStatus />,
      { auth: { token: makeToken({ exp }), userId: 1, role: 'CLIENTE' } }
    );

    expect(screen.getByText('Sesión activa')).toBeTruthy();
    expect(await screen.findByText('Sesión cerrada', {}, { timeout: 4500 })).toBeTruthy();
    expect(localStorage.getItem('mine_auth')).toBeNull();
  });
});
