import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  standalone:true,
  selector: 'app-product-categories',
  imports: [CommonModule],
  templateUrl: './product-categories.html',
  styleUrl: './product-categories.scss',
})
export class ProductCategories {
  categories = [
    { name: 'Men', image: '/assets/cat-men.jpg' },
    { name: 'Women', image: '/assets/cat-women.jpg' },
    { name: 'Accessories', image: '/assets/cat-accessories.jpg' }
  ];
}
