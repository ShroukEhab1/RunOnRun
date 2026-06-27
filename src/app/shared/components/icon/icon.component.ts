import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type IconName =
  | 'search'
  | 'heart'
  | 'cart'
  | 'arrow-right'
  | 'arrow-left'
  | 'plus'
  | 'minus'
  | 'close'
  | 'trash'
  | 'edit'
  | 'star'
  | 'truck'
  | 'box'
  | 'quote'
  | 'chevron-down'
  | 'facebook'
  | 'twitter'
  | 'linkedin'
  | 'shoe'
  | 'check'
  | 'thumbs-up'
  | 'thumbs-down'
  | 'refresh';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <ng-container [ngSwitch]="name">
        <g *ngSwitchCase="'search'">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3-3" />
        </g>
        <path *ngSwitchCase="'heart'" d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />
        <g *ngSwitchCase="'cart'">
          <path d="M6 6h15l-1.5 9H7.5L6 6z" />
          <path d="M6 6L5 3H2" />
          <circle cx="9" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </g>
        <path *ngSwitchCase="'arrow-right'" d="M5 12h14M13 6l6 6-6 6" />
        <path *ngSwitchCase="'arrow-left'" d="M19 12H5M11 6l-6 6 6 6" />
        <path *ngSwitchCase="'plus'" d="M12 5v14M5 12h14" />
        <path *ngSwitchCase="'minus'" d="M5 12h14" />
        <path *ngSwitchCase="'close'" d="M6 6l12 12M18 6L6 18" />
        <g *ngSwitchCase="'trash'">
          <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
        </g>
        <g *ngSwitchCase="'edit'">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
        </g>
        <path *ngSwitchCase="'star'" d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
        <g *ngSwitchCase="'truck'">
          <path d="M1 6h12v10H1z" />
          <path d="M13 10h4l3 3v3h-7z" />
          <circle cx="6" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </g>
        <g *ngSwitchCase="'box'">
          <path d="M12 2l9 5v10l-9 5-9-5V7z" />
          <path d="M12 12l9-5M12 12v10M12 12L3 7" />
        </g>
        <path *ngSwitchCase="'quote'" d="M4 14c0-3 2-5 5-5v3c-2 0-3 1-3 3h3v5H4v-6zm10 0c0-3 2-5 5-5v3c-2 0-3 1-3 3h3v5h-5v-6z" />
        <path *ngSwitchCase="'chevron-down'" d="M6 9l6 6 6-6" />
        <path *ngSwitchCase="'facebook'" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        <path *ngSwitchCase="'twitter'" d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
        <g *ngSwitchCase="'linkedin'">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-12h4v2" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </g>
        <g *ngSwitchCase="'shoe'">
          <path d="M3 18h18M3 20h18M3 16v-6c0-1.5 1.5-2.5 3-2.5h3v2l7 1 5 1.5v4H3z" />
          <circle cx="12" cy="13" r="1.5" />
        </g>
        <path *ngSwitchCase="'check'" d="M5 12l5 5L20 7" />
        <path *ngSwitchCase="'thumbs-up'" d="M7 22V11l4-7h1a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2l-2 10H7zM3 11h2v11H3z" />
        <path *ngSwitchCase="'thumbs-down'" d="M17 2v11l-4 7h-1a2 2 0 0 1-2-2v-4H4a2 2 0 0 1-2-2l2-10h13zM21 13h-2V2h2z" />
        <path *ngSwitchCase="'refresh'" d="M4 4v5h5M20 20v-5h-5M5 19a9 9 0 0 0 14-3M19 5a9 9 0 0 0-14 3" />
      </ng-container>
    </svg>
  `,
  styles: [`:host { display: inline-flex; line-height: 0; }`],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  @Input({ required: true }) name!: IconName;
  @Input() size = 20;
}
