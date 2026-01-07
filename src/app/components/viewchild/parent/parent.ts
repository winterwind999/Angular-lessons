import { Component, ViewChild } from '@angular/core';
import { Child } from '../child/child';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-parent',
  imports: [Child, HlmButtonImports],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  // do this if child is in if statement
  // @ViewChild('child', { static: false }) child!: ElementRef;

  @ViewChild(Child) child!: Child;

  increment() {
    this.child.increment();
  }
}
