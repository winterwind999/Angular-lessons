import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { toast } from 'ngx-sonner';
import { User } from '../../../schemas/user';
import { AuthService } from '../../../services/auth-service';
import { UserService } from '../../../services/user-service';

@Component({
  selector: 'app-dashboard',
  imports: [
    ReactiveFormsModule,
    HlmButtonImports,
    HlmInputImports,
    HlmFieldImports,
    HlmTableImports,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  router = inject(Router);
  authService = inject(AuthService);
  userService = inject(UserService);

  userList = signal<User[]>([]);

  onLogout() {
    this.authService.clearTokens();
    this.router.navigateByUrl('/freeprojectapi');
  }

  createNewUserForm: FormGroup = new FormGroup({
    emailId: new FormControl(''),
    fullName: new FormControl(''),
    password: new FormControl(''),
  });

  ngOnInit(): void {
    this.getAllUsers();
  }

  getAllUsers() {
    this.userService.getAllUsers().subscribe({
      next: (result: any) => {
        this.userList.set(result.data);
      },
      error: (error: any) => {
        console.log('error', error);

        toast('Error fetching users', {
          description: error?.message || 'Failed to load users',
        });
      },
    });
  }

  onSubmit() {
    if (this.createNewUserForm.invalid) {
      this.createNewUserForm.markAllAsTouched();
      return;
    }

    const formValue = this.createNewUserForm.value;

    const createPayload = {
      userId: 0,
      emailId: formValue.emailId,
      fullName: formValue.fullName,
      password: formValue.password,
    };

    this.userService.createNewUser(createPayload as User).subscribe({
      next: (result: any) => {
        if (!result.result) {
          toast(result.message);
          return;
        }

        toast('Create Success');
        this.getAllUsers();
        this.resetForm();
      },
      error: (error: any) => {
        toast('Create Error', {
          description: error.error.message,
        });
      },
    });
  }

  resetForm() {
    this.createNewUserForm.reset();
  }
}
