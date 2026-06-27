import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../../core/models/cart-item.model';
import { IconComponent } from '../icon/icon.component';
import { QuantityStepperComponent } from '../quantity-stepper/quantity-stepper.component';

@Component({
  selector: 'app-cart-line-item',
  standalone: true,
  imports: [CommonModule, IconComponent, QuantityStepperComponent],
  templateUrl: './cart-line-item.component.html',
  styleUrls: ['./cart-line-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartLineItemComponent {
  @Input({ required: true }) item!: CartItem;
  @Input() compact = false;
  @Output() quantityChange = new EventEmitter<number>();
  @Output() remove = new EventEmitter<void>();
}
