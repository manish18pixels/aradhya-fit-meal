import { Component, output } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
})
export class HeroComponent {
  readonly menuClick = output<void>();
}
