import { Component, EventEmitter, Output } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-child',
  imports: [HlmButtonImports],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  @Output() emitted = new EventEmitter<void>();

  toEmit() {
    this.emitted.emit();
  }
}
