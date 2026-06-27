import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="accordion">
      <button
        type="button"
        class="accordion__header"
        [attr.aria-expanded]="open"
        (click)="open = !open"
      >
        <span>{{ title }}</span>
        <app-icon name="chevron-down" [size]="18" [class.accordion__icon--open]="open"></app-icon>
      </button>
      <div class="accordion__body" *ngIf="open">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styleUrls: ['./accordion.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionComponent {
  @Input({ required: true }) title!: string;
  @Input() open = false;
}
