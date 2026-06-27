import {
  ChangeDetectionStrategy,
  Component,
  inject,
  ChangeDetectorRef,
} from '@angular/core'; // 👈 أضفنا ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { CartService } from '../../../core/services/cart.service';

interface MegaMenuColumn {
  title: string;
  links: { label: string; route: string; queryParams?: any }[];
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly cart = inject(CartService);
  private readonly cdr = inject(ChangeDetectorRef); // 👈 عمل inject للـ ChangeDetectorRef

  // 🛠️ قمنا بتغيير الـ route والـ queryParams لتصبح الروابط فريدة
  readonly navLinks = [
    {
      label: 'Men',
      //route: '/products',
      queryParams: { category: 'men' },
      mega: true,
      featured: {
        image: 'assets/images/n1.jpg',
        title: 'Engineered For Speed',
        linkText: "Explore Men's Tech",
        //route: '/products',
      },
    },
    {
      label: 'Women',
      //route: '/products',
      queryParams: { category: 'women' },
      mega: true,
      featured: {
        image: 'assets/images/n2.jpg',
        title: 'Empowered Every Step',
        linkText: "Explore Women's Gear",
        //route: '/products',
      },
    },
    {
      label: 'Kids',
      //route: '/products',
      queryParams: { category: 'kids' },
      mega: true,
      featured: {
        image: 'assets/images/n3.jpg', // الصورة الموجودة في لقطة الشاشة للطفل
        title: 'All Day Play',
        linkText: 'Explore Kids Style',
        //route: '/products',
      },
    },
    {
      label: 'Collections',
      //route: '/collections',
      mega: true,
      featured: {
        image: 'assets/images/n4.jpg',
        title: 'The Streetwear Drop',
        linkText: 'Explore Collections',
        //route: '/products',
      },
    }, // مسار مختلف للمجموعات
    {
      label: 'Sale',
      //route: '/collections',
      mega: true,
      featured: {
        image: 'assets/images/n5.jpg',
        title: 'Upgrade For Less',
        linkText: 'Claim Up to 22% Off',
        //route: '/products',
      },
    },
  ];

  readonly megaMenuColumns: MegaMenuColumn[] = [
    {
      title: 'New & Featured',
      links: [
        {
          label: 'New Arrivals',
          route: '/products',
          queryParams: { filter: 'new' },
        },
        {
          label: 'Best Sellers',
          route: '/products',
          queryParams: { filter: 'best' },
        },
        {
          label: 'Limited Edition',
          route: '/products',
          queryParams: { filter: 'limited' },
        },
        {
          label: 'Blackout Series',
          route: '/products',
          queryParams: { filter: 'blackout' },
        },
        {
          label: 'Volt Neon Line',
          route: '/products',
          queryParams: { filter: 'volt-neon' },
        },
        {
          label: 'Eco-Pack',
          route: '/products',
          queryParams: { filter: 'eco-pack' },
        },
        {
          label: 'Sport Slides',
          route: '/products',
          queryParams: { filter: 'sport-slides' },
        },
        {
          label: 'Recovery Sandals',
          route: '/products',
          queryParams: { filter: 'recovery-sandals' },
        },
      ],
    },
    {
      title: 'Shoes By Activity',
      links: [
        {
          label: 'Running Shoes',
          route: '/products',
          queryParams: { filter: 'running' },
        },
        {
          label: 'Gym & Training',
          route: '/products',
          queryParams: { filter: 'gym-training' },
        },
        {
          label: 'Lifestyle Sneakers',
          route: '/products',
          queryParams: { filter: 'lifestyle' },
        },
        {
          label: 'New Arrivals',
          route: '/products',
          queryParams: { filter: 'new' },
        },
        {
          label: 'Best Sellers',
          route: '/products',
          queryParams: { filter: 'best' },
        },
        {
          label: 'Limited Edition',
          route: '/products',
          queryParams: { filter: 'limited' },
        },
        {
          label: 'Blackout Series',
          route: '/products',
          queryParams: { filter: 'blackout' },
        },
        {
          label: 'Volt Neon Line',
          route: '/products',
          queryParams: { filter: 'volt-neon' },
        },
      ],
    },
    {
      title: 'Summer & Comfort',
      links: [
        {
          label: 'Sport Slides',
          route: '/products',
          queryParams: { filter: 'sport-slides' },
        },
        {
          label: 'Recovery Sandals',
          route: '/products',
          queryParams: { filter: 'recovery-sandals' },
        },
        {
          label: 'Everyday Sneakers',
          route: '/products',
          queryParams: { filter: 'everyday' },
        },
        {
          label: 'Blackout Series',
          route: '/products',
          queryParams: { filter: 'blackout' },
        },
        {
          label: 'Volt Neon Line',
          route: '/products',
          queryParams: { filter: 'volt-neon' },
        },
        {
          label: 'Eco-Pack',
          route: '/products',
          queryParams: { filter: 'eco-pack' },
        },
        {
          label: 'New Arrivals',
          route: '/products',
          queryParams: { filter: 'new' },
        },
        {
          label: 'Best Sellers',
          route: '/products',
          queryParams: { filter: 'best' },
        },
      ],
    },
    {
      title: 'Special Collections',
      links: [
        {
          label: 'Blackout Series',
          route: '/products',
          queryParams: { filter: 'blackout' },
        },
        {
          label: 'Volt Neon Line',
          route: '/products',
          queryParams: { filter: 'volt-neon' },
        },
        {
          label: 'Eco-Pace',
          route: '/products',
          queryParams: { filter: 'eco-pace' },
        },
        {
          label: 'New Arrivals',
          route: '/products',
          queryParams: { filter: 'new' },
        },
        {
          label: 'Best Sellers',
          route: '/products',
          queryParams: { filter: 'best' },
        },
        {
          label: 'Limited Edition',
          route: '/products',
          queryParams: { filter: 'limited' },
        },
        {
          label: 'Blackout Series',
          route: '/products',
          queryParams: { filter: 'blackout' },
        },
        {
          label: 'Volt Neon Line',
          route: '/products',
          queryParams: { filter: 'volt-neon' },
        },
      ],
    },
    {
      title: 'Shoes By Activity',
      links: [
        {
          label: 'Running Shoes',
          route: '/products',
          queryParams: { filter: 'running' },
        },
      ],
    },
    {
      title: 'Activewear & Gear',
      links: [
        {
          label: 'Tights',
          route: '/products',
          queryParams: { filter: 'tights' },
        },
        {
          label: 'Sports Bras',
          route: '/products',
          queryParams: { filter: 'sports-bras' },
        },
        {
          label: 'Jackets',
          route: '/products',
          queryParams: { filter: 'jackets' },
        },
        {
          label: 'Accessories',
          route: '/products',
          queryParams: { filter: 'accessories' },
        },
        {
          label: 'Training Equipment',
          route: '/products',
          queryParams: { filter: 'training-equipment' },
        },
      ],
    },
  ];
  activeNavLink: any = null;
  menuOpen = false;
  megaMenuOpen = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.cdr.markForCheck();
  }

  openMegaMenu(link: any): void {
    this.megaMenuOpen = true;
    this.activeNavLink = link; // تخزين القسم النشط حالياً
    this.cdr.markForCheck();
  }

  closeMegaMenu(): void {
    this.megaMenuOpen = false;
    this.activeNavLink = null;
    this.cdr.markForCheck();
  }

  // 🛠️ دالة للتحكم بفتح وإغلاق المنيو عند الضغط (Click)
  toggleMegaMenuFromClick(event: Event, isMega: boolean): void {
    if (isMega) {
      event.preventDefault(); // منع الانتقال للمسار إذا كان هناك ميجا منيو
      this.megaMenuOpen = !this.megaMenuOpen;
      this.cdr.markForCheck();
    } else {
      this.menuOpen = false;
      this.closeMegaMenu();
    }
  }

  openCart(): void {
    this.cart.openDrawer();
  }
}
