import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BrnNavigationMenuImports } from '@spartan-ng/brain/navigation-menu';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmNavigationMenuImports } from '@spartan-ng/helm/navigation-menu';
import { HlmToasterImports } from '@spartan-ng/helm/sonner';
import { ChevronDownIcon, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    LucideAngularModule,
    HlmButtonImports,
    BrnNavigationMenuImports,
    HlmNavigationMenuImports,
    HlmToasterImports,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly ChevronDownIcon = ChevronDownIcon;

  protected readonly title = signal('angular_lessons');
}
