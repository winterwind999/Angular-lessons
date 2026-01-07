import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { toast } from 'ngx-sonner';
import { catchError, retry, throwError } from 'rxjs';
import { AuthService } from '../services/auth-service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  return next(req).pipe(
    retry({ count: 3, delay: 1000, resetOnSuccess: true }),
    catchError((error: HttpErrorResponse) => {
      if (error.status >= 500) {
        toast('Internal Server Error', {
          description: error.message || 'Something went wrong',
        });
      } else if (error.status >= 400 && error.status < 500 && error.status !== 401) {
        toast('Request Error', {
          description: error.error?.message || error.message,
        });
      }

      return throwError(() => error);
    })
  );
};
