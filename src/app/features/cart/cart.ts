import { Component } from '@angular/core';
import { StrategyFactory } from '../../patterns/strategy/strategy-factory';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
export type DiscountType = 'regular' | 'premium' | 'employee';

@Component({
  selector: 'app-cart',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {

  price = 1000;
  userType: DiscountType = 'regular';
  finalPrice = 0;

  constructor(
    private strategyFactory: StrategyFactory
  ) { }

  calculate() {
    const strategy = this.strategyFactory.getStrategy(this.userType);
    this.finalPrice = strategy.calculate(this.price);
  }
}
