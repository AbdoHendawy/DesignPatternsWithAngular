import { Injectable } from '@angular/core';
import { DiscountStrategy } from './discount-strategy';

@Injectable({
  providedIn: 'root',
})
export class EmployeeDiscountStrategy implements DiscountStrategy  {
  calculate(price: number): number {
    return price * 0.7;
  }

}
