function normalizeRole(role) {
  if (typeof role !== 'string') return '';
  return role.trim().toUpperCase().replace(/^ROLE_/, '');
}

export function hasAnyRole(role, allowedRoles) {
  const normalizedRole = normalizeRole(role);
  if (!normalizedRole || !Array.isArray(allowedRoles)) return false;

  return allowedRoles.some(
    (allowedRole) => normalizeRole(allowedRole) === normalizedRole
  );
}

export function isAdminRole(role) {
  return hasAnyRole(role, ['ADMIN']);
}

export function isSellerRole(role) {
  return hasAnyRole(role, ['VENDEDOR']);
}