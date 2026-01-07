import { Component, EventEmitter, Input, Output } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-toggle',
  imports: [HlmButtonImports],
  templateUrl: './toggle.html',
  styleUrl: './toggle.css',
})
export class Toggle {
  @Input() value = false;
  @Output() valueChange = new EventEmitter<boolean>();

  toggle() {
    this.valueChange.emit(!this.value);
  }
}
