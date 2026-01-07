import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { EyeClosedIcon, EyeIcon, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-template-form',
  imports: [LucideAngularModule, FormsModule, HlmButtonImports, HlmFieldImports, HlmInputImports],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {
  readonly EyeIcon = EyeIcon;
  readonly EyeClosedIcon = EyeClosedIcon;
  showPassword = signal(false);

  userObj = {
    name: '',
    username: '',
    email: '',
    password: '',
  };

  onSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }

    alert(JSON.stringify(form.value));
  }

  onReset(form: NgForm) {
    form.resetForm();
  }
}
