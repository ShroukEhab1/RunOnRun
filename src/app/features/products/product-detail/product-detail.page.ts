import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { BreadcrumbsComponent } from '../../../shared/components/breadcrumbs/breadcrumbs.component';
import { RatingStarsComponent } from '../../../shared/components/rating-stars/rating-stars.component';
import { IconComponent } from '../../../shared/components/icon/icon.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { ProductGridComponent } from '../../../shared/components/product-grid/product-grid.component';
import { AccordionComponent } from '../../../shared/components/accordion/accordion.component';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    BreadcrumbsComponent,
    RatingStarsComponent,
    IconComponent,
    ButtonComponent,
    ProductGridComponent,
    AccordionComponent,
  ],
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  readonly breadcrumbs = [
    { label: 'Men', route: '/products' },
    { label: 'Shoes By Activity', route: '/products' },
    { label: 'Running Shoes', route: '/products' },
  ];

  product: Product | undefined;
  selectedImage = '';
  selectedColor = '';
  selectedSize = 0;
  mainImageIndex = 0;

  constructor() {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    this.product = this.productService.getBySlug(slug);
    if (this.product) {
      this.selectedImage = this.product.images[0];
      this.selectedColor = this.product.colors[0]?.name ?? '';
      this.selectedSize = this.product.sizes[1] ?? this.product.sizes[0];
    }
  }

  get relatedProducts(): Product[] {
    return this.product
      ? this.productService.getRelated(this.product.slug)
      : [];
  }

  selectImage(index: number): void {
    if (!this.product) return;
    this.mainImageIndex = index;
    this.selectedImage = this.product.images[index];
  }

  selectColor(name: string): void {
    this.selectedColor = name;
  }

  selectSize(size: number): void {
    this.selectedSize = size;
  }

  addToBag(): void {
    if (this.product) {
      this.cartService.addToCart(this.product, this.selectedColor, this.selectedSize);
    }
  }

  getRatingPercent(star: number): number {
    const counts = [24, 8, 3, 1, 1];
    const starIndex = [5, 4, 3, 2, 1].indexOf(star);
    const total = counts.reduce((a, b) => a + b, 0);
    return starIndex >= 0 ? (counts[starIndex] / total) * 100 : 0;
  }

  getRatingCount(star: number): number {
    const counts: Record<number, number> = { 5: 24, 4: 8, 3: 3, 2: 1, 1: 1 };
    return counts[star] ?? 0;
  }
}
