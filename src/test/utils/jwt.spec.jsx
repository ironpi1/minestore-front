import { decodeToken, isTokenExpired } from '../../utils/jwt';

const makeToken = (payload) => {
  const encoded = btoa(JSON.stringify(payload))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  return `x.${encoded}.y`;
};

describe('jwt', () => {
  it('detects an expired token', () => {
    const past = Math.floor(Date.now() / 1000) - 60;

    expect(isTokenExpired(makeToken({ exp: past }))).toBeTrue();
  });

  it('accepts a token that has not expired', () => {
    const future = Math.floor(Date.now() / 1000) + 3600;

    expect(isTokenExpired(makeToken({ exp: future }))).toBeFalse();
  });

  it('does not treat an undecodable token as expired', () => {
    expect(decodeToken('test-token')).toBeNull();
    expect(isTokenExpired('test-token')).toBeFalse();
  });
});
