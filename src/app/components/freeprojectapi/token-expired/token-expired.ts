import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-token-expired',
  imports: [HlmButtonImports],
  templateUrl: './token-expired.html',
  styleUrl: './token-expired.css',
})
export class TokenExpired {
  router = inject(Router);

  toLogin() {
    this.router.navigateByUrl('/freeprojectapi');
  }
}
