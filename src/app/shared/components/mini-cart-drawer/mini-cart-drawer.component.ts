import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { IconComponent } from '../icon/icon.component';
import { CartLineItemComponent } from '../cart-line-item/cart-line-item.component';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-mini-cart-drawer',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent, CartLineItemComponent, ButtonComponent],
  templateUrl: './mini-cart-drawer.component.html',
  styleUrls: ['./mini-cart-drawer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MiniCartDrawerComponent {
  readonly cart = inject(CartService);

  close(): void {
    this.cart.closeDrawer();
  }

  onQuantityChange(id: string, qty: number): void {
    this.cart.updateQuantity(id, qty);
  }

  onRemove(id: string): void {
    this.cart.removeItem(id);
  }
}
