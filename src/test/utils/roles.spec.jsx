import { hasAnyRole, isAdminRole, isSellerRole } from '../../utils/roles';

describe('roles', () => {
  it('recognizes ADMIN with prefix, lowercase, and surrounding spaces', () => {
    expect(isAdminRole('ADMIN')).toBeTrue();
    expect(isAdminRole('ROLE_ADMIN')).toBeTrue();
    expect(isAdminRole(' admin ')).toBeTrue();
  });

  it('distinguishes VENDEDOR from ADMIN and CLIENTE', () => {
    expect(isSellerRole('VENDEDOR')).toBeTrue();
    expect(isSellerRole('ADMIN')).toBeFalse();
    expect(isAdminRole('CLIENTE')).toBeFalse();
  });

  it('rejects null roles and invalid allowed-role lists', () => {
    expect(hasAnyRole(null, ['ADMIN'])).toBeFalse();
    expect(hasAnyRole('ADMIN', undefined)).toBeFalse();
    expect(hasAnyRole('VENDEDOR', ['ADMIN', 'VENDEDOR'])).toBeTrue();
  });
});
