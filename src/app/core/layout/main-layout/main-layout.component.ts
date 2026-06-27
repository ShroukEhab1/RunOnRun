import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { FooterComponent } from '../../../shared/components/footer/footer.component';
import { NewsletterComponent } from '../../../shared/components/newsletter/newsletter.component';
import { MiniCartDrawerComponent } from '../../../shared/components/mini-cart-drawer/mini-cart-drawer.component';
import { OrderSuccessModalComponent } from '../../../shared/components/order-success-modal/order-success-modal.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    NewsletterComponent,
    MiniCartDrawerComponent,
    OrderSuccessModalComponent,
  ],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
    <app-newsletter></app-newsletter>
    <app-footer></app-footer>
    <app-mini-cart-drawer></app-mini-cart-drawer>
    <app-order-success-modal></app-order-success-modal>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutComponent {}
