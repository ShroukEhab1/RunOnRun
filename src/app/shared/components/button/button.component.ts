import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'dark'
  | 'ghost';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <a
      *ngIf="routerLink; else btn"
      [routerLink]="routerLink"
      [class]="getButtonClasses()"
      (click)="clicked.emit()"
    >
      <span class="btn-text"> {{ label }}<ng-content></ng-content> </span>
    </a>

    <ng-template #btn>
      <button
        [type]="type"
        [disabled]="disabled"
        [class]="getButtonClasses()"
        (click)="clicked.emit()"
      >
        <span class="btn-text"> {{ label }}<ng-content></ng-content> </span>
      </button>
    </ng-template>
  `,
  styleUrls: ['./button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  @Input() label: string = ''; // 🌟 استقبال النص كـ Input صريح
  @Input() variant: ButtonVariant = 'primary';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled = false;
  @Input() fullWidth = false;
  @Input() normalCase = false;
  @Input() routerLink?: string | string[];
  @Output() clicked = new EventEmitter<void>();

  getButtonClasses(): string {
    return [
      'btn',
      `btn--${this.variant}`,
      this.fullWidth ? 'btn--full' : '',
      this.normalCase ? 'btn--normal-case' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }
}
