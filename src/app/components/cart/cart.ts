import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartItem } from '../../meal.model';

@Component({
  imports: [FormsModule],
  selector: 'app-cart',
  templateUrl: './cart.html',
})
export class CartComponent {
  readonly items = input.required<CartItem[]>();
  readonly close = output<void>();
  readonly quantityChange = output<{ mealId: string; change: number }>();
  readonly orderPlaced = output<boolean>();
  paymentMethod = 'UPI';
  deliveryAddress = '';
  checkoutStarted = false;

  get subtotal(): number {
    return this.items().reduce((total, item) => total + item.meal.price * item.quantity, 0);
  }

  get includesSubscription(): boolean {
    return this.items().some((item) => item.subscription);
  }
}
