import { Component } from '@angular/core';
import { Toggle } from '../toggle/toggle';

@Component({
  selector: 'app-some-page',
  imports: [Toggle],
  templateUrl: './some-page.html',
  styleUrl: './some-page.css',
})
export class SomePage {
  isEnabled = true;
}
