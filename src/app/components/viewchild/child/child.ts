import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-child',
  imports: [HlmButtonImports],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  count = signal(0);

  increment() {
    this.count.update((c) => c + 1);
  }
}
