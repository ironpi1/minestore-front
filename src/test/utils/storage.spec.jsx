import { clearStoredAuth, getStoredAuth, saveAuth } from '../../utils/storage';

const makeToken = (payload) => `x.${btoa(JSON.stringify(payload))}.y`;

describe('storage', () => {
  it('saves and retrieves a session', () => {
    saveAuth({ token: 'test-token', role: 'ADMIN', userId: 1 });

    expect(getStoredAuth()).toEqual({
      token: 'test-token',
      role: 'ADMIN',
      userId: 1,
    });
  });

  it('returns null when absent, cleared, or expired', () => {
    expect(getStoredAuth()).toBeNull();

    saveAuth({ token: 'test-token', role: 'ADMIN', userId: 1 });
    clearStoredAuth();
    expect(getStoredAuth()).toBeNull();

    saveAuth({
      token: makeToken({ exp: Math.floor(Date.now() / 1000) - 60 }),
      role: 'ADMIN',
      userId: 1,
    });
    expect(getStoredAuth()).toBeNull();
    expect(localStorage.getItem('mine_auth')).toBeNull();
  });

  it('rejects a session without a token', () => {
    expect(() => saveAuth({ role: 'ADMIN' })).toThrow();
  });
});
