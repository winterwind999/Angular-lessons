import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, shareReplay, Subject, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = 'https://api.freeprojectapi.com/api/UserApp';
  private refreshTokenInProgress: Observable<any> | null = null;

  tokenExpired$: Subject<boolean> = new Subject<boolean>();

  http = inject(HttpClient);

  login(email: string, password: string) {
    return this.http.post(`${this.API_URL}/login`, {
      emailId: email,
      password,
    });
  }

  refreshToken() {
    if (this.refreshTokenInProgress) {
      return this.refreshTokenInProgress;
    }

    const emailId = localStorage.getItem('emailId');
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');

    this.refreshTokenInProgress = this.http
      .post(`${this.API_URL}/refresh`, {
        emailId,
        token: accessToken,
        refreshToken,
      })
      .pipe(
        tap(() => {
          this.refreshTokenInProgress = null;
        }),
        catchError((error) => {
          this.refreshTokenInProgress = null;
          return throwError(() => error);
        }),
        shareReplay(1)
      );

    return this.refreshTokenInProgress;
  }

  clearTokens() {
    localStorage.removeItem('emailId');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }
}
