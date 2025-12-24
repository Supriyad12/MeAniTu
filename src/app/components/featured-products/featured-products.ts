import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({ 
  standalone:true,
  selector: 'app-featured-products',
  imports: [ CommonModule],
  templateUrl: './featured-products.html',
  styleUrl: './featured-products.scss',
})
export class FeaturedProducts {
  products = [
    { title: 'Stylish Shirt', image: '/assets/p1.jpg', price: '₹799' },
    { title: 'Elegant Dress', image: '/assets/p2.jpg', price: '₹1499' },
    { title: 'Classic Watch', image: '/assets/p3.jpg', price: '₹1299' }
  ];
}
