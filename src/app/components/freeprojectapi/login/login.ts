import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { EyeClosedIcon, EyeIcon, LucideAngularModule } from 'lucide-angular';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [
    LucideAngularModule,
    ReactiveFormsModule,
    HlmFieldImports,
    HlmInputImports,
    HlmButtonImports,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  readonly EyeIcon = EyeIcon;
  readonly EyeClosedIcon = EyeClosedIcon;
  showPassword = signal(false);

  router = inject(Router);
  authService = inject(AuthService);

  loginForm: FormGroup = new FormGroup({
    email: new FormControl('winterwind999@gmail.com', [Validators.required]),
    password: new FormControl('1234', [Validators.required]),
  });

  ngOnInit(): void {
    if (localStorage.getItem('refreshToken')) {
      this.router.navigateByUrl('/dashboard');
    }
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const formValue = this.loginForm.value;

    this.authService.login(formValue.email, formValue.password).subscribe({
      next: (result: any) => {
        localStorage.setItem('emailId', result.data.emailId);
        localStorage.setItem('accessToken', result.data.token);
        localStorage.setItem('refreshToken', result.data.refreshToken);
        this.router.navigateByUrl('/dashboard');
      },
      error: (error: any) => {
        alert(`Login Failed: ${error.message}`);
      },
    });
  }
}
