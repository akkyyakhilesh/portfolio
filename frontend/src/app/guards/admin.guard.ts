import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  if (localStorage.getItem('admin_auth') === 'true') return true;
  router.navigate(['/admin/login']);
  return false;
};
