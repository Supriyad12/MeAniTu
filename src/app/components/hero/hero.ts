import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
@Component({
    standalone: true,
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
 slides = [
    {
      image: '/assets/hero1.jpg',
      title: 'Discover Latest Trends',
      subtitle: 'New Collection 2025',
      ctaText: 'Shop Now'
    },
    {
      image: '/assets/hero2.jpg',
      title: 'Exclusive Offers',
      subtitle: 'Up to 50% Off',
      ctaText: 'Explore Deals'
    }
  ];
    slide = [
    'Unmatched Excellence',
    'Top Choice',
    'Premium Quality',
    'Trusted Performance',
    'Superior Designs'
  ];
}
