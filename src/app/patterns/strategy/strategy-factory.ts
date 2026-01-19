import { Injectable } from '@angular/core';
import { DiscountStrategy } from './discount-strategy';
import { RegularDiscountStrategy } from './regular-strategy';
import { PremiumDiscountStrategy } from './premium-strategy';
import { EmployeeDiscountStrategy } from './employee-strategy';;
export type DiscountType = 'regular' | 'premium' | 'employee';

@Injectable({
  providedIn: 'root',
})
export class StrategyFactory  {
  private strategies: Record<DiscountType, DiscountStrategy> = {
    regular: new RegularDiscountStrategy(),
    premium: new PremiumDiscountStrategy(),
    employee: new EmployeeDiscountStrategy()
  };

  getStrategy(type: DiscountType): DiscountStrategy {
    return this.strategies[type] ?? this.strategies.regular;
  }

}
