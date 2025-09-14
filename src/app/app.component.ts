import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'itsBogo';
   selectedUnits: number = 2;
  totalPrice: number = 18;

  sizes = ['S', 'M', 'L', 'XL'];
  colors = ['Black', 'White', 'Blue', 'Red'];

  selectedOptions = [
    { size: 'S', color: 'Black' },
    { size: 'S', color: 'White' }
  ];

  selectUnits(units: number, price: number, discount: number) {
    this.selectedUnits = units;
    this.totalPrice = price;
  }
}
