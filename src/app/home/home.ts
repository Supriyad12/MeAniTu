import { Component } from '@angular/core';
import { Navbar } from "../components/navbar/navbar";
import { Footer } from "../components/footer/footer";
import { Hero } from "../components/hero/hero";
import { About } from "../components/about/about";
import { Cta } from "../components/cta/cta";
import { ProductCategories } from "../components/product-categories/product-categories";
import { FeaturedProducts } from "../components/featured-products/featured-products";

@Component({
  standalone:true,
  selector: 'app-home',
  imports: [Navbar, Footer, Hero, About, Cta, ProductCategories, FeaturedProducts],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
