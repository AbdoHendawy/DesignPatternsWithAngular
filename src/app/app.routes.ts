import { Routes } from '@angular/router';
import { Cart } from './features/cart/cart';
import { Home } from './features/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'patterns/strategy',
    component: Cart
  },
  {
    path: 'patterns/factory',
    component: Cart
  },
  {
    path: 'patterns/observer',
    component: Cart
  }
];
