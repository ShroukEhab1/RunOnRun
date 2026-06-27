import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

export interface ProductFilters {
  categories: string[];
  sizes: number[];
  priceMin: number;
  priceMax: number;
  colors: string[];
  inStock: boolean;
  outOfStock: boolean;
}

@Injectable({ providedIn: 'root' })
export class FilterService {
  readonly filters = signal<ProductFilters>({
    categories: [],
    sizes: [],
    priceMin: 0,
    priceMax: 900,
    colors: [],
    inStock: true,
    outOfStock: false,
  });

  readonly sortBy = signal<'default' | 'price-asc' | 'price-desc'>('default');

  updateFilters(partial: Partial<ProductFilters>): void {
    this.filters.update((f) => ({ ...f, ...partial }));
  }

  toggleCategory(category: string): void {
    this.filters.update((f) => {
      const categories = f.categories.includes(category)
        ? f.categories.filter((c) => c !== category)
        : [...f.categories, category];
      return { ...f, categories };
    });
  }

  toggleSize(size: number): void {
    this.filters.update((f) => {
      const sizes = f.sizes.includes(size)
        ? f.sizes.filter((s) => s !== size)
        : [...f.sizes, size];
      return { ...f, sizes };
    });
  }

  toggleColor(color: string): void {
    this.filters.update((f) => {
      const colors = f.colors.includes(color)
        ? f.colors.filter((c) => c !== color)
        : [...f.colors, color];
      return { ...f, colors };
    });
  }

  applyFilters(products: Product[]): Product[] {
    const f = this.filters();
    let result = products.filter((p) => {
      if (f.categories.length && !f.categories.includes(p.activity)) return false;
      if (f.sizes.length && !f.sizes.some((s) => p.sizes.includes(s))) return false;
      if (p.price < f.priceMin || p.price > f.priceMax) return false;
      if (f.colors.length && !p.colors.some((c) => f.colors.includes(c.hex))) return false;
      if (!f.inStock && p.inStock) return false;
      if (!f.outOfStock && !p.inStock) return false;
      return true;
    });

    const sort = this.sortBy();
    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }
}
