import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal-component',
  imports: [],
  templateUrl: './signal-component.html',
  styleUrl: './signal-component.css',
})
export class SignalComponent {
  // Signal: Fine-grained update. Angular knows exactly where to change the DOM.
  framework = signal('React');

  // Standard Variable: Relies on Zone.js to check the entire component tree after the timeout.
  // This causes "Global" change detection, which is less efficient.
  framework2 = 'React';

  constructor() {
    setTimeout(() => {
      this.framework.set('Angular');

      this.framework2 = 'Angular';
    }, 5000);
  }
}