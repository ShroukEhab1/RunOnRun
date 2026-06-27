import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-quantity-stepper',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="stepper" role="group" aria-label="Quantity">
      <button type="button" class="stepper__btn" aria-label="Decrease quantity" (click)="decrease()">
        <app-icon name="minus" [size]="14"></app-icon>
      </button>
      <span class="stepper__value">{{ quantity }}</span>
      <button type="button" class="stepper__btn" aria-label="Increase quantity" (click)="increase()">
        <app-icon name="plus" [size]="14"></app-icon>
      </button>
    </div>
  `,
  styleUrls: ['./quantity-stepper.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuantityStepperComponent {
  @Input() quantity = 1;
  @Output() quantityChange = new EventEmitter<number>();

  decrease(): void {
    if (this.quantity > 1) {
      this.quantityChange.emit(this.quantity - 1);
    }
  }

  increase(): void {
    this.quantityChange.emit(this.quantity + 1);
  }
}
