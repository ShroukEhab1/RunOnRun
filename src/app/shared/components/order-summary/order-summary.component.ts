import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartItem } from '../../../core/models/cart-item.model';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent],
  templateUrl: './order-summary.component.html',
  styleUrls: ['./order-summary.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSummaryComponent {
  @Input() items: CartItem[] = [];
  @Input() subtotal = 0;
  @Input() showItems = false;
  @Input() buttonLabel = 'Checkout';
  @Input() guestNote = false;
  @Output() checkout = new EventEmitter<void>();

  orderNote = '';
  discountCode = '';
}
