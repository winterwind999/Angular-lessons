import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const refreshToken = localStorage.getItem('refreshToken');

  if (refreshToken == null) {
    router.navigateByUrl('/freeprojectapi');
    return false;
  } else {
    return true;
  }
};
