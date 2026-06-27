import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs.component';
import { CartLineItemComponent } from '../../shared/components/cart-line-item/cart-line-item.component';
import { OrderSummaryComponent } from '../../shared/components/order-summary/order-summary.component';
import { ProductGridComponent } from '../../shared/components/product-grid/product-grid.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    BreadcrumbsComponent,
    CartLineItemComponent,
    OrderSummaryComponent,
    ProductGridComponent,
  ],
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartPage {
  readonly cart = inject(CartService);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  readonly breadcrumbs = [
    { label: 'Men', route: '/products' },
    { label: 'Shoes By Activity', route: '/products' },
    { label: 'Running Shoes', route: '/products' },
  ];

  readonly alsoBought = this.productService.getRelated('', 4);

  onQuantityChange(id: string, qty: number): void {
    this.cart.updateQuantity(id, qty);
  }

  onRemove(id: string): void {
    this.cart.removeItem(id);
  }

  checkout(): void {
    this.router.navigate(['/checkout']);
  }
}
