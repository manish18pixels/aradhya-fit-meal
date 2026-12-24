export interface Meal {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number;
  protein: number;
  category: 'Bowls' | 'Mains' | 'Breakfast' | 'Snacks';
  tag?: string;
  image: string;
}

export interface CartItem {
  meal: Meal;
  quantity: number;
  subscription?: true;
}
