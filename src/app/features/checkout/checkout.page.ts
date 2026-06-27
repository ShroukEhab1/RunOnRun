import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs.component';
import { OrderSummaryComponent } from '../../shared/components/order-summary/order-summary.component';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbsComponent, OrderSummaryComponent],
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutPage {
  readonly cart = inject(CartService);

  readonly breadcrumbs = [
    { label: 'Men', route: '/products' },
    { label: 'Shoes By Activity', route: '/products' },
    { label: 'Running Shoes', route: '/products' },
  ];

  contact = { fullName: '', email: '', phone: '' };
  shipping = { street: '', city: '', district: '', country: 'Egypt' };
  paymentMethod: 'cod' | 'card' = 'cod';
  card = { number: '', expiry: '', cvc: '', name: '' };
  useShippingAsBilling = true;

  payNow(): void {
    this.cart.clearCart();
    this.cart.openSuccessModal();
  }
}
