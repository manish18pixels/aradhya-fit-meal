import { Component, computed, signal } from '@angular/core';
import { AuthComponent, AuthResult } from './components/auth/auth';
import { CartComponent } from './components/cart/cart';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { MenuComponent } from './components/menu/menu';
import { MealPlanName, PlansComponent } from './components/plans/plans';
import { CartItem, Meal } from './meal.model';

@Component({
  imports: [HeaderComponent, HeroComponent, MenuComponent, PlansComponent, CartComponent, AuthComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly cartOpen = signal(false);
  readonly authOpen = signal(false);
  readonly notice = signal('');
  readonly cartItems = signal<CartItem[]>([]);
  readonly cartCount = computed(() => this.cartItems().reduce((total, item) => total + item.quantity, 0));

  readonly meals: Meal[] = [
    { id: 'green-goddess', name: 'Green Goddess Bowl', description: 'Herby chicken, avocado, quinoa, greens & lemon tahini.', price: 349, calories: 420, protein: 32, category: 'Bowls', tag: 'Bestseller', image: 'photo-1512621776951-a57141f2eefd' },
    { id: 'tandoori-power', name: 'Tandoori Power Plate', description: 'Smoky paneer, sweet potato, crunchy slaw & mint yogurt.', price: 329, calories: 460, protein: 28, category: 'Mains', tag: 'Veg favorite', image: 'photo-1546069901-ba9599a7e63c' },
    { id: 'sunday-sunshine', name: 'Sunday Sunshine Bowl', description: 'Golden eggs, roasted tomatoes, greens & sourdough crunch.', price: 299, calories: 390, protein: 24, category: 'Breakfast', image: 'photo-1490645935967-10de6ba17061' },
    { id: 'miso-salmon', name: 'Miso Glow Salmon', description: 'Miso-glazed salmon, brown rice, edamame & sesame greens.', price: 429, calories: 510, protein: 36, category: 'Mains', tag: 'High protein', image: 'photo-1467003909585-2f8a72700288' },
    { id: 'rainbow-crunch', name: 'Rainbow Crunch Bowl', description: 'Crispy chickpeas, seasonal veg, hummus & green goddess dressing.', price: 299, calories: 380, protein: 21, category: 'Bowls', image: 'photo-1512621776951-a57141f2eefd' },
    { id: 'cacao-bites', name: 'Cacao Energy Bites', description: 'Date, almond & dark cacao bites for your afternoon reset.', price: 149, calories: 180, protein: 8, category: 'Snacks', image: 'photo-1490645935967-10de6ba17061' },
  ];

  addToCart(meal: Meal): void {
    this.cartItems.update((items) => {
      const existing = items.find((item) => item.meal.id === meal.id);
      return existing
        ? items.map((item) => item.meal.id === meal.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { meal, quantity: 1 }];
    });
    this.showNotice(`${meal.name} added to your bag`);
  }

  updateQuantity(mealId: string, change: number): void {
    this.cartItems.update((items) => items
      .map((item) => item.meal.id === mealId ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  }

  selectPlan(plan: MealPlanName): void {
    const planDetails: Record<MealPlanName, { id: string; price: number; meals: number }> = {
      'Little by little': { id: 'little-by-little', price: 899, meals: 3 },
      'All week, all good': { id: 'all-week', price: 1699, meals: 6 },
      'Made for your week': { id: 'made-for-your-week', price: 2799, meals: 10 },
    };
    const details = planDetails[plan];

    const meal: Meal = {
      id: `plan-${details.id}`,
      name: `${plan} · weekly plan`,
      description: `${details.meals} fresh chef-made meals, delivered weekly.`,
      price: details.price,
      calories: 0,
      protein: 0,
      category: 'Mains',
      tag: 'Weekly subscription',
      image: 'photo-1512621776951-a57141f2eefd',
    };
    this.cartItems.update((items) => [
      ...items.filter((item) => !item.subscription),
      { meal, quantity: 1, subscription: true },
    ]);
    this.cartOpen.set(true);
    this.showNotice(`${plan} added to your bag`);
  }

  handleAuthentication(result: AuthResult): void {
    this.authOpen.set(false);
    this.showNotice(`You're ${result.action === 'register' ? 'all signed up' : 'signed in'}, ${result.name}!`);
  }

  completeOrder(isSubscription: boolean): void {
    this.cartItems.set([]);
    this.cartOpen.set(false);
    this.showNotice(isSubscription
      ? 'Weekly plan started! Your feel-good meals are on their way.'
      : 'Order placed! Your feel-good food is on its way.');
  }

  scrollToMenu(): void {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  }

  private showNotice(message: string): void {
    this.notice.set(message);
    window.setTimeout(() => this.notice.set(''), 3200);
  }
}
