import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmRadioGroupImports } from '@spartan-ng/helm/radio-group';

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule, HlmRadioGroupImports, HlmInputImports],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {
  colorOptions: string[] = ['red', 'blue', 'green', 'white', 'brown'];
  color = signal('red');
}
