import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { ProductGridComponent } from '../../shared/components/product-grid/product-grid.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { Testimonial } from '../../core/models/ui.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ButtonComponent,
    ProductGridComponent,
    IconComponent,
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  private readonly productService = inject(ProductService);

  readonly bestSellers = this.productService.getBestSellers();

  readonly categories = [
    { title: 'RUNNING', image: 'assets/images/2.png', route: '/products' },
    { title: 'TRAINING', image: 'assets/images/3.png', route: '/products' },
    { title: 'LIFESTYLE', image: 'assets/images/4.png', route: '/products' },
  ];

  readonly features = [
    {
      icon: 'shoe' as const,
      title: 'Cloud Like Comfort',
      desc: 'Engineered with zero-gravity foam soles to absorb impact and cushion every single stride to be happy.',
    },
    {
      icon: 'truck' as const,
      title: 'Fast Track Delivery',
      desc: 'Get your premium running shoes delivered straight to your doorstep within 24–48 hours max.',
    },
    {
      icon: 'refresh' as const,
      title: 'Risk Free Trial',
      desc: 'Wrong fit? No worries. Enjoy an easy, hassle-free 14-day exchange with free return shipping permanently.',
    },
  ];

  readonly editorials = [
    {
      title: 'The Soul Of The Pitch',
      subtitle: 'Engineered for creators who dictate the game with pure energy',
      image: 'assets/images/14.png',
      alt: 'Soccer player on the pitch',
    },
    {
      title: 'The Masterclass',
      subtitle: 'Where classic heritage meets modern',
      image: 'assets/images/15.png',
      alt: 'Athletes training',
    },
  ];

  readonly testimonials: Testimonial[] = [
    {
      id: '1',
      quote:
        'Extremely lightweight and breathable. It feels like walking on clouds during my long runs.',
      author: 'Emma Watson',
      avatar: 'assets/images/9.png',
      date: 'Jun 12, 2022',
      rating: 4.9,
    },
    {
      id: '2',
      quote:
        'Premium materials and clean aesthetics. Looks even better in reality than in the photos.',
      author: 'Emma Watson',
      avatar: 'assets/images/10.png',
      date: 'Jun 12, 2022',
      rating: 4.9,
    },
    {
      id: '3',
      quote:
        'Excellent sole grip and responsiveness for daily intense workouts. Definitely buying another color.',
      author: 'Emma Watson',
      avatar: 'assets/images/11.png',
      date: 'Jun 12, 2022',
      rating: 4.9,
    },
  ];

  testimonialIndex = 0;

  prevTestimonial(): void {
    this.testimonialIndex =
      (this.testimonialIndex - 1 + this.testimonials.length) %
      this.testimonials.length;
  }

  nextTestimonial(): void {
    this.testimonialIndex =
      (this.testimonialIndex + 1) % this.testimonials.length;
  }

  visibleTestimonials(): Testimonial[] {
    const result: Testimonial[] = [];
    for (let i = 0; i < 3; i++) {
      result.push(
        this.testimonials[
          (this.testimonialIndex + i) % this.testimonials.length
        ],
      );
    }
    return result;
  }
}
