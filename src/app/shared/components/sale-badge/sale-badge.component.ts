import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sale-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="sale-badge">-{{ percent }}%</span>`,
  styles: [`
    .sale-badge {
      position: absolute;
      top: 12px;
      left: 12px;
      background: #fb205a;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 4px;
      z-index: 1;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SaleBadgeComponent {
  @Input({ required: true }) percent!: number;
}
