import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-rating-stars',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="rating" [attr.aria-label]="'Rating: ' + rating + ' out of 5'">
      <app-icon
        *ngFor="let star of stars"
        name="star"
        [size]="size"
        [class.rating__star--filled]="star <= rating"
        class="rating__star"
      ></app-icon>
    </div>
  `,
  styles: [`
    .rating { display: flex; gap: 2px; }
    .rating__star { color: #e4e4e7; }
    .rating__star--filled { color: #fbbf24; fill: #fbbf24; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatingStarsComponent {
  @Input() rating = 5;
  @Input() size = 16;
  readonly stars = [1, 2, 3, 4, 5];
}
