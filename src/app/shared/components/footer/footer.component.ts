import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { FooterLinkGroup } from '../../../core/models/ui.model';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly linkGroups: FooterLinkGroup[] = [
    {
      title: 'SHOP',
      links: [
        { label: "Men's Running", route: '/products' },
        { label: 'New Arrivals', route: '/products' },
        { label: 'Best Sellers', route: '/products' },
        { label: 'Accessories', route: '/products' },
      ],
    },
    {
      title: 'EXPLORE',
      links: [
        { label: 'The Style Room', route: '/' },
        { label: 'Our Technology', route: '/' },
        { label: 'Sustainability', route: '/' },
        { label: 'Store Locator', route: '/' },
      ],
    },
    {
      title: 'SUPPORT',
      links: [
        { label: 'Order Tracking', route: '/' },
        { label: 'Shipping & Delivery', route: '/' },
        { label: '14-Day Returns', route: '/' },
        { label: 'Contact Us', route: '/' },
      ],
    },
  ];
}
