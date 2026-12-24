import { Component, input, output, signal } from '@angular/core';
import { Meal } from '../../meal.model';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
})
export class MenuComponent {
  readonly meals = input.required<Meal[]>();
  readonly addMeal = output<Meal>();
  readonly categories = ['All', 'Bowls', 'Mains', 'Breakfast', 'Snacks'] as const;
  readonly selectedCategory = signal<string>('All');

  filteredMeals(): Meal[] {
    const category = this.selectedCategory();
    return category === 'All' ? this.meals() : this.meals().filter((meal) => meal.category === category);
  }
}
