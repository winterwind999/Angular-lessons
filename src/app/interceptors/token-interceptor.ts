import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth-service';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  const accessToken = localStorage.getItem('accessToken');

  let newReq = req;

  if (accessToken) {
    newReq = req.clone({
      setHeaders: { Authorization: `Bearer ${accessToken}` },
    });
  }

  return next(newReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        return authService.refreshToken().pipe(
          switchMap((result: any) => {
            console.log('result ', result);

            localStorage.setItem('accessToken', result.data.token);
            localStorage.setItem('refreshToken', result.data.refreshToken);

            const retriedReq = req.clone({
              setHeaders: { Authorization: `Bearer ${result.data.token}` },
            });
            return next(retriedReq);
          }),
          catchError((refreshError) => {
            authService.clearTokens();
            authService.tokenExpired$.next(true);
            router.navigateByUrl('/token-expired');
            return throwError(() => refreshError);
          })
        );
      }
      return throwError(() => error);
    })
  );
};
