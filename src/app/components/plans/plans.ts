import { Component, output } from '@angular/core';

export type MealPlanName = 'Little by little' | 'All week, all good' | 'Made for your week';

@Component({
  selector: 'app-plans',
  templateUrl: './plans.html',
})
export class PlansComponent {
  readonly selectPlan = output<MealPlanName>();
}
