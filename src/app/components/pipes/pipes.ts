import {
  DatePipe,
  JsonPipe,
  LowerCasePipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes',
  imports: [UpperCasePipe, LowerCasePipe, TitleCasePipe, DatePipe, SlicePipe, JsonPipe],
  templateUrl: './pipes.html',
  styleUrl: './pipes.css',
})
export class Pipes {
  framework = 'Angular';
  title = 'learning about angular';
  currentDate = new Date();
  numsArray = [1, 2, 3, 4, 5];
  students = [
    { name: 'john', age: 12 },
    { name: 'bryan', age: 11 },
    { name: 'mark', age: 13 },
  ];
}
