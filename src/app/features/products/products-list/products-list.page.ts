import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { FilterService } from '../../../core/services/filter.service';
import { BreadcrumbsComponent } from '../../../shared/components/breadcrumbs/breadcrumbs.component';
import { ProductGridComponent } from '../../../shared/components/product-grid/product-grid.component';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbsComponent, ProductGridComponent],
  templateUrl: './products-list.page.html',
  styleUrls: ['./products-list.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsListPage {
  private readonly productService = inject(ProductService);
  readonly filterService = inject(FilterService);

  readonly breadcrumbs = [
    { label: 'Men', route: '/products' },
    { label: 'Shoes By Activity', route: '/products' },
    { label: 'Running Shoes' },
  ];

  readonly allProducts = this.productService.getAll();

  readonly filteredProducts = computed(() =>
    this.filterService.applyFilters(this.allProducts)
  );

  readonly categoryOptions = [
    { label: 'Running', value: 'running', count: 12 },
    { label: 'Training', value: 'training', count: 3 },
    { label: 'Lifestyle', value: 'lifestyle', count: 24 },
  ];

  readonly sizes = [38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49];

  readonly colorOptions = [
    { hex: '#FB205A', label: 'Red' },
    { hex: '#F97316', label: 'Orange' },
    { hex: '#F5E6D3', label: 'Beige' },
    { hex: '#255AF6', label: 'Blue' },
    { hex: '#1E1E1E', label: 'Black' },
  ];

  filtersOpen = false;

  onPriceChange(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.filterService.updateFilters({ priceMax: value });
  }
}
