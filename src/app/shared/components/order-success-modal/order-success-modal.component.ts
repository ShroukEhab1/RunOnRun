import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { IconComponent } from '../icon/icon.component';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-order-success-modal',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent, ButtonComponent],
  templateUrl: './order-success-modal.component.html',
  styleUrls: ['./order-success-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSuccessModalComponent {
  readonly cart = inject(CartService);

  close(): void {
    this.cart.closeSuccessModal();
  }
}
