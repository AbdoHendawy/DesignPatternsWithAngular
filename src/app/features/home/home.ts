import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    RouterModule,
    CommonModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  patterns = [
    {
      name: 'Strategy Pattern',
      description: 'Dynamic business rules without conditionals',
      route: '/patterns/strategy',
      id: 1,
    },
    {
      name: 'Factory Pattern',
      description: 'Centralized object creation',
      route: '/patterns/factory',
      id: 2,
    },
    {
      name: 'Observer Pattern',
      description: 'State changes using RxJS',
      route: '/patterns/observer',
      id: 3

    }
  ];
}
