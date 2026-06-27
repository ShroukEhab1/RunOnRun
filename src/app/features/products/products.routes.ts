import { Routes } from '@angular/router';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./products-list/products-list.page').then((m) => m.ProductsListPage),
    title: "Men's Running Shoes — RunOnRun",
  },
  {
    path: ':slug',
    loadComponent: () =>
      import('./product-detail/product-detail.page').then((m) => m.ProductDetailPage),
    title: 'Product — RunOnRun',
  },
];
