import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { EyeClosedIcon, EyeIcon, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-reactive-form',
  imports: [
    LucideAngularModule,
    ReactiveFormsModule,
    HlmButtonImports,
    HlmFieldImports,
    HlmInputImports,
  ],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  readonly EyeIcon = EyeIcon;
  readonly EyeClosedIcon = EyeClosedIcon;
  showPassword = signal(false);

  userForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    username: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
  });

  onSubmit() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    alert(JSON.stringify(this.userForm.value));
  }

  onReset() {
    this.userForm.reset();
  }
}
