import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
})
export class HeaderComponent {
  readonly cartCount = input.required<number>();
  readonly cartClick = output<void>();
  readonly accountClick = output<void>();
}
