import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BreadcrumbItem } from '../../../core/models/ui.model';

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol class="breadcrumbs__list">
        <li *ngFor="let item of items; let last = last" class="breadcrumbs__item">
          <a *ngIf="item.route && !last" [routerLink]="item.route" class="breadcrumbs__link">
            {{ item.label }}
          </a>
          <span *ngIf="!item.route || last" [class.breadcrumbs__current]="last">
            {{ item.label }}
          </span>
          <span *ngIf="!last" class="breadcrumbs__sep" aria-hidden="true">&gt;</span>
        </li>
      </ol>
    </nav>
  `,
  styleUrls: ['./breadcrumbs.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbsComponent {
  @Input({ required: true }) items: BreadcrumbItem[] = [];
}
