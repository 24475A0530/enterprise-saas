export interface PermissionCheckOptions {
  requiredPermissions: string[];
  userPermissions: string[];
  isSuperAdmin?: boolean;
}

export function hasPermission(options: PermissionCheckOptions): boolean {
  if (options.isSuperAdmin) return true;
  if (options.userPermissions.includes('*') || options.userPermissions.includes('admin:*')) return true;
  
  return options.requiredPermissions.every(req => {
    return options.userPermissions.some(userPerm => {
      if (userPerm === req) return true;
      if (userPerm.endsWith(':*')) {
        const prefix = userPerm.slice(0, -2);
        return req.startsWith(prefix);
      }
      return false;
    });
  });
}
