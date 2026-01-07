import { NgClass, NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';

@Component({
  selector: 'app-dynamic-css-class',
  imports: [FormsModule, NgClass, NgStyle, HlmInputImports, HlmButtonImports],
  templateUrl: './dynamic-css-class.html',
  styleUrl: './dynamic-css-class.css',
})
export class DynamicCssClass {
  myClassName = signal('bg-red-500');
  isDestructive = signal(true);

  bgColorStyle = signal('red');

  myCss = {
    'background-color': 'blue',
    'border-radius': '100px',
    height: '100px',
    width: '100px',
    padding: '100px',
  };
}
