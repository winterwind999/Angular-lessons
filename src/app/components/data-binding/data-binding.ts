import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  framework: string = 'Angular';

  className: string = 'bg-red-500 h-5 w-full';

  showAlert() {
    alert('Hello');
  }

  onStateChanged() {
    alert("State changed")
  }

  changeFramework(framework: string) {
    this.framework = framework
  }
}
